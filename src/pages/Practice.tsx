import { Link, useLocation, useSearchParams } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { Segmented } from "@/components/ui/Segmented";
import { TiltCard } from "@/components/ui/TiltCard";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { DrawCheck } from "@/components/ui/DrawCheck";
import { XpRing } from "@/components/game/XpRing";
import { DifficultyTag } from "@/components/lesson/Section";
import { CHALLENGES, CHALLENGE_TOPICS, type Challenge } from "@/content/challenges";
import { LEVELS } from "@/content";
import type { Difficulty, LevelId } from "@/content/types";
import { XP, useProgress } from "@/store/progressStore";
import { softSpring, spring } from "@/lib/motion";
import { cn } from "@/lib/cn";

type LevelFilter = "all" | "1" | "2" | "3";
type DiffFilter = "any" | Difficulty;
type StatusFilter = "all" | "todo" | "solved";

/** Strip `code` / **bold** markers for a plain one-line preview. */
const plain = (s: string) => s.replace(/\*\*|`/g, "");

export default function Practice() {
  const [params, setParams] = useSearchParams();
  const location = useLocation();
  const exercises = useProgress((s) => s.exercises);

  const level = (["1", "2", "3"].includes(params.get("level") ?? "") ? params.get("level") : "all") as LevelFilter;
  const diff = (["easy", "medium", "tricky"].includes(params.get("diff") ?? "") ? params.get("diff") : "any") as DiffFilter;
  const status = (["todo", "solved"].includes(params.get("status") ?? "") ? params.get("status") : "all") as StatusFilter;
  const topics = CHALLENGE_TOPICS(level === "all" ? undefined : (Number(level) as LevelId));
  const topic = topics.includes(params.get("topic") ?? "") ? params.get("topic")! : "";

  function set(key: string, value: string, defaultValue: string) {
    const next = new URLSearchParams(params);
    if (value === defaultValue) next.delete(key);
    else next.set(key, value);
    if (key === "level") next.delete("topic");
    setParams(next, { replace: true, preventScrollReset: true });
  }

  const solvedCount = CHALLENGES.filter((c) => exercises[c.id]?.solved).length;
  const list = CHALLENGES.filter(
    (c) =>
      (level === "all" || c.level === Number(level)) &&
      (diff === "any" || c.difficulty === diff) &&
      (!topic || c.topic === topic) &&
      (status === "all" || (status === "solved") === !!exercises[c.id]?.solved),
  );
  const filtered = level !== "all" || diff !== "any" || status !== "all" || !!topic;

  return (
    <Container className="pt-10">
      <PageHeader
        eyebrow="Practice arena"
        title="Sharpen your skills"
        subtitle="Extra challenges with everyday problems. Each one is checked by hidden tests, with hints when you need them."
      >
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <div className="glass flex items-center gap-3 rounded-2xl py-2 pr-4 pl-2">
            <XpRing progress={solvedCount / CHALLENGES.length} size={44} stroke={5} label={`${solvedCount} of ${CHALLENGES.length} solved`}>
              <span className="font-mono text-xs font-bold">{solvedCount}</span>
            </XpRing>
            <div className="text-sm leading-tight">
              <p className="font-semibold text-ink">
                {solvedCount} of {CHALLENGES.length} solved
              </p>
              <p className="text-muted">
                +{XP.challenge.easy} to +{XP.challenge.tricky} XP each
              </p>
            </div>
          </div>
        </div>
      </PageHeader>

      {/* filters */}
      <div className="mb-6 space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <Segmented
            label="Level"
            layoutId="pf-level"
            value={level}
            onChange={(v) => set("level", v, "all")}
            options={[
              { value: "all", label: <>All<span className="hidden sm:inline"> levels</span></> },
              ...LEVELS.map((l) => ({
                value: String(l.id) as LevelFilter,
                label: (
                  <>
                    <span className="hidden size-2 rounded-full sm:inline-block" style={{ background: l.color }} />
                    {l.name}
                  </>
                ),
              })),
            ]}
          />
          <Segmented
            label="Difficulty"
            layoutId="pf-diff"
            value={diff}
            onChange={(v) => set("diff", v, "any")}
            options={[
              { value: "any", label: "Any" },
              { value: "easy", label: "Easy" },
              { value: "medium", label: "Medium" },
              { value: "tricky", label: "Tricky" },
            ]}
          />
          <Segmented
            label="Status"
            layoutId="pf-status"
            value={status}
            onChange={(v) => set("status", v, "all")}
            options={[
              { value: "all", label: "All" },
              { value: "todo", label: "To do" },
              { value: "solved", label: "Solved" },
            ]}
          />
        </div>
        <div role="group" aria-label="Topic" className="-mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
          <Icon name="filter" size={15} className="shrink-0 text-muted" />
          {["", ...topics].map((t) => {
            const active = t === topic;
            return (
              <motion.button
                key={t || "all"}
                type="button"
                aria-pressed={active}
                onClick={() => set("topic", t, "")}
                whileTap={{ scale: 0.95 }}
                transition={spring}
                className={cn(
                  "shrink-0 rounded-full border px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors",
                  active
                    ? "border-primary-2/60 bg-primary/20 text-ink"
                    : "border-line bg-surface text-muted hover:border-line-2 hover:text-ink",
                )}
              >
                {t || "All topics"}
              </motion.button>
            );
          })}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {list.length} {list.length === 1 ? "challenge" : "challenges"} shown
      </p>

      <motion.ul layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((c, i) => (
            <motion.li
              key={c.id}
              layout
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1, transition: { ...softSpring, delay: Math.min(i, 8) * 0.035 } }}
              exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.16 } }}
            >
              <ChallengeCard c={c} search={location.search} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {list.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="glass mx-auto mt-4 max-w-md rounded-[var(--radius-card)] p-8 text-center"
          >
            <Icon name="target" size={28} className="mx-auto mb-3 text-muted" />
            <p className="font-display font-semibold text-ink">
              {status === "solved" ? "Nothing solved here yet" : "No challenges match"}
            </p>
            <p className="mt-1 text-sm text-muted">Try a different level, topic or difficulty.</p>
            {filtered && (
              <Button className="mt-4" size="sm" variant="secondary" onClick={() => setParams(new URLSearchParams(), { replace: true })}>
                <Icon name="reset" size={14} /> Clear filters
              </Button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </Container>
  );
}

/** A tiny code-ish picture for each challenge topic, shown on the card's tile. */
const TOPIC_GLYPH: Record<string, string> = {
  Operators: "+ %",
  Strings: 'f"{}"',
  Loops: "for",
  Lists: "[ ]",
  Dictionaries: "{k:v}",
  "If / else": "if:",
  Comprehensions: "[x…]",
  Errors: "try",
  Classes: "class",
  Regex: "r\\d+",
  Sorting: "sorted",
  Files: "open",
  Recursion: "f(f)",
  Generators: "yield",
  Decorators: "@",
  Dataclasses: "@dc",
  "Big-O": "O(n)",
  asyncio: "await",
};

function ChallengeCard({ c, search }: { c: Challenge; search: string }) {
  const state = useProgress((s) => s.exercises[c.id]);
  const lvl = LEVELS.find((l) => l.id === c.level)!;
  const solved = !!state?.solved;
  const started = !solved && (state?.attempts ?? 0) > 0;
  const glyph = TOPIC_GLYPH[c.topic] ?? "py";
  const tone = solved ? "var(--success)" : lvl.color;
  return (
    <TiltCard max={5} spot={tone} className="group h-full">
      <Link
        to={`/practice/${c.id}`}
        state={{ search }}
        className="flex h-full flex-col rounded-[var(--radius-card)] p-5 focus-visible:outline-offset-[-2px]"
      >
        <div className="mb-3 flex items-start gap-3">
          <span
            aria-hidden="true"
            className="relative grid size-12 shrink-0 place-items-center rounded-xl border font-mono font-bold transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110"
            style={{
              color: tone,
              borderColor: `color-mix(in oklab, ${tone} 40%, transparent)`,
              background: `linear-gradient(145deg, color-mix(in oklab, ${tone} 24%, transparent), color-mix(in oklab, ${tone} 6%, transparent))`,
              fontSize: glyph.length > 4 ? 11 : glyph.length > 2 ? 13 : 16,
            }}
          >
            {glyph}
            {solved && (
              <span className="absolute -right-1.5 -bottom-1.5 grid size-5 place-items-center rounded-full border-2 border-bg bg-success text-[#06281a]">
                <Icon name="check" size={11} strokeWidth={3.5} />
              </span>
            )}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 text-xs font-medium text-muted">
              <span className="size-2 rounded-full" style={{ background: lvl.color }} aria-hidden="true" />
              <span className="truncate">
                {lvl.name} · {c.topic}
              </span>
              <span className="ml-auto shrink-0">
                {solved ? (
                  <span className="inline-flex items-center gap-1 font-semibold text-success">
                    <DrawCheck size={18} /> Solved
                  </span>
                ) : started ? (
                  <span className="text-accent-ink">In progress</span>
                ) : null}
              </span>
            </div>
            <h2 className="mt-0.5 text-lg leading-snug font-semibold text-ink">{c.title}</h2>
          </div>
        </div>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted">{plain(c.prompt[0])}</p>
        <div className="mt-auto flex items-center gap-2 pt-4">
          <DifficultyTag level={c.difficulty} />
          <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[11px] font-semibold text-ink-2">
            +{XP.challenge[c.difficulty]} XP
          </span>
          <span className="ml-auto inline-flex items-center gap-1 text-sm font-semibold text-primary-2">
            {solved ? "Open" : started ? "Continue" : "Solve"}
            <Icon name="arrowRight" size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </TiltCard>
  );
}
