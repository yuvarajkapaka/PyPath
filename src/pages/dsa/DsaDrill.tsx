import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { Paragraphs, Rich } from "@/components/lesson/RichText";
import { DifficultyPill } from "@/components/dsa/bits";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Spinner } from "@/components/ui/Spinner";
import { getDsaItem } from "@/data/dsa";
import { loadContent } from "@/data/dsa/content";
import type { ProblemContent } from "@/data/dsa/content-types";
import { PATTERNS, PROBLEM_PATTERN, type PatternId } from "@/data/dsa/patterns";
import { buildRound, DRILL_SIZE, type DrillQuestion } from "@/lib/drill";
import { dsaGate } from "@/lib/dsaGate";
import { shake, spring } from "@/lib/motion";
import { useDsa } from "@/store/dsaStore";
import { useProgress } from "@/store/progressStore";
import { cn } from "@/lib/cn";

const PATTERN_COUNT = Object.keys(PATTERNS).length;
const PROBLEM_COUNT = Object.keys(PROBLEM_PATTERN).length;

/** "Which technique?": read a problem, pick the idea that cracks it. Spotting the pattern is the interview skill. */
export default function DsaDrill() {
  const quickTest = useDsa((s) => s.quickTest?.passed ?? false);
  const completed = useProgress((s) => s.completed);
  const gate = dsaGate(completed, quickTest);
  const [round, setRound] = useState<DrillQuestion[] | null>(null);
  const [i, setI] = useState(0);
  const [picks, setPicks] = useState<(PatternId | null)[]>([]);
  const finished = !!round && i >= round.length;

  const start = () => {
    const r = buildRound(DRILL_SIZE);
    setRound(r);
    setPicks(r.map(() => null));
    setI(0);
  };

  return (
    <Container className="max-w-3xl pt-8">
      <PageHeader
        tone="dsa"
        eyebrow="DSA track · practice"
        title="Which technique?"
        subtitle="Read a problem and pick the idea that cracks it. No code: in an interview, spotting the pattern is half the battle."
      />

      {!gate.unlocked ? (
        <div className="glass mt-6 rounded-[var(--radius-card)] p-6">
          <p className="text-sm text-ink-2">The drill uses problems from the DSA track, which opens after Python Level 1 (or the quick test).</p>
          <ButtonLink to="/dsa" variant="dsa" size="sm" className="mt-4">
            Go to the DSA map <Icon name="arrowRight" />
          </ButtonLink>
        </div>
      ) : !round ? (
        <Intro onStart={start} />
      ) : finished ? (
        <Summary round={round} picks={picks} onAgain={start} />
      ) : (
        <Play
          round={round}
          i={i}
          picks={picks}
          onPick={(p) => setPicks((a) => a.map((x, k) => (k === i ? p : x)))}
          onNext={() => setI((n) => n + 1)}
        />
      )}

      <CheatSheet />
    </Container>
  );
}

function Intro({ onStart }: { onStart: () => void }) {
  const reduce = useReducedMotion();
  return (
    <motion.div initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass mt-6 rounded-[var(--radius-card)] p-6">
      <ul className="space-y-2 text-sm text-ink-2">
        <li className="flex gap-2">
          <Icon name="target" size={16} className="mt-0.5 shrink-0 text-dsa-2" /> {DRILL_SIZE} problems from the sheet, each with four techniques to pick from.
        </li>
        <li className="flex gap-2">
          <Icon name="bulb" size={16} className="mt-0.5 shrink-0 text-dsa-2" /> After each one you see the problem's name and the clue that gives the technique away.
        </li>
        <li className="flex gap-2">
          <Icon name="keyboard" size={16} className="mt-0.5 shrink-0 text-dsa-2" /> Keys 1 to 4 pick, Enter goes on. {PROBLEM_COUNT} problems, {PATTERN_COUNT} techniques.
        </li>
      </ul>
      <Button variant="dsa" className="mt-6" onClick={onStart}>
        Start a round <Icon name="arrowRight" />
      </Button>
    </motion.div>
  );
}

function useProblem(id: string | undefined) {
  const [content, setContent] = useState<{ id: string; c: ProblemContent } | null>(null);
  useEffect(() => {
    if (!id) return;
    let live = true;
    void loadContent(id).then((c) => {
      if (live && c && c.kind !== "concept") setContent({ id, c });
    });
    return () => {
      live = false;
    };
  }, [id]);
  return content && content.id === id ? content.c : null;
}

function Play({
  round,
  i,
  picks,
  onPick,
  onNext,
}: {
  round: DrillQuestion[];
  i: number;
  picks: (PatternId | null)[];
  onPick: (p: PatternId) => void;
  onNext: () => void;
}) {
  const reduce = useReducedMotion();
  const q = round[i];
  const content = useProblem(q.id);
  const chosen = picks[i];
  const answered = chosen !== null;
  const nextRef = useRef<HTMLButtonElement>(null);
  const item = getDsaItem(q.id);
  const last = i + 1 >= round.length;

  // Fetch the next problem while this one is being read.
  useEffect(() => {
    const next = round[i + 1];
    if (next) void loadContent(next.id);
  }, [round, i]);

  const pick = useCallback(
    (p: PatternId) => {
      if (answered || !content) return;
      onPick(p);
      // Once the explanation has opened, bring it and the Next button into view (phones) and focus Next.
      setTimeout(() => {
        nextRef.current?.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
        nextRef.current?.focus({ preventScroll: true });
      }, 320);
    },
    [answered, content, onPick, reduce],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      const n = Number(e.key);
      if (!answered && n >= 1 && n <= q.choices.length) {
        e.preventDefault();
        pick(q.choices[n - 1]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [answered, pick, q.choices]);

  const right = picks.filter((p, k) => p !== null && p === round[k].answer).length;

  return (
    <div className="mt-6">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex flex-1 gap-1" aria-hidden="true">
          {round.map((r, k) => (
            <span
              key={k}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-colors",
                picks[k] === null ? (k === i ? "bg-dsa/40" : "bg-surface-2") : picks[k] === r.answer ? "bg-success" : "bg-danger",
              )}
            />
          ))}
        </div>
        <span className="font-mono text-xs text-muted tabular-nums" aria-label={`Problem ${i + 1} of ${round.length}, ${right} right so far`}>
          {i + 1}/{round.length}
        </span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.section
          key={i}
          initial={reduce ? false : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, x: -24 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          aria-label={`Problem ${i + 1}`}
          className="glass rounded-[var(--radius-card)] p-4 sm:p-6"
        >
          {!content ? (
            <div className="flex items-center gap-2 py-10 text-sm text-muted">
              <Spinner size={16} /> Loading the problem…
            </div>
          ) : (
            <>
              <p className="text-[15px] text-ink-2 italic">
                <Rich text={content.story} />
              </p>
              <Paragraphs items={content.task} className="mt-3 space-y-2 text-[15px] leading-relaxed text-ink" />
              {content.examples[0] && (
                <p className="mt-3 rounded-lg border border-line bg-code px-3 py-2 font-mono text-[12.5px] text-ink-2">
                  {content.examples[0].input} <span className="text-muted">→</span> {content.examples[0].output}
                </p>
              )}

              <p id="drill-q" className="mt-5 mb-2.5 font-display text-sm font-semibold text-ink">
                Which technique cracks it?
              </p>
              <div role="radiogroup" aria-labelledby="drill-q" className="grid gap-2 sm:grid-cols-2">
                {q.choices.map((p, k) => {
                  const isRight = p === q.answer;
                  const isChosen = chosen === p;
                  const good = answered && isRight;
                  const bad = answered && isChosen && !isRight;
                  return (
                    <motion.button
                      key={p}
                      type="button"
                      role="radio"
                      aria-checked={isChosen}
                      disabled={answered}
                      onClick={() => pick(p)}
                      initial={false}
                      animate={bad && !reduce ? shake : { x: 0 }}
                      whileTap={answered ? undefined : { scale: 0.97 }}
                      transition={spring}
                      className={cn(
                        "flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-sm transition-[border-color,background-color,opacity] duration-200 disabled:cursor-default",
                        good
                          ? "border-success/60 bg-success/10 text-ink"
                          : bad
                            ? "border-danger/60 bg-danger/10 text-ink"
                            : "border-line bg-surface text-ink-2 hover:border-line-2 hover:text-ink",
                        answered && !good && !bad && "opacity-55",
                      )}
                    >
                      <span
                        className={cn(
                          "grid size-6 shrink-0 place-items-center rounded-md border font-mono text-xs",
                          good ? "border-success bg-success text-[#06281a]" : bad ? "border-danger bg-danger text-white" : "border-line-2",
                        )}
                      >
                        {good ? <Icon name="check" size={13} strokeWidth={3} /> : bad ? <Icon name="x" size={13} strokeWidth={3} /> : k + 1}
                      </span>
                      {PATTERNS[p].name}
                    </motion.button>
                  );
                })}
              </div>

              <AnimatePresence initial={false}>
                {answered && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 space-y-2.5 border-t border-line pt-4 text-sm" role="status">
                      <p className="flex flex-wrap items-center gap-2">
                        <span className={cn("font-semibold", chosen === q.answer ? "text-success" : "text-danger")}>
                          {chosen === q.answer ? "Right." : "Not this time."}
                        </span>
                        <span className="text-ink-2">This is</span>
                        <Link to={`/dsa/p/${q.id}`} className="font-medium text-ink underline decoration-dsa/50 underline-offset-4 hover:decoration-dsa">
                          {item?.title ?? q.id}
                        </Link>
                        <DifficultyPill difficulty={item?.difficulty ?? null} />
                      </p>
                      <p className="text-ink-2">
                        <span className="font-semibold text-ink">{PATTERNS[q.answer].name}: </span>
                        {PATTERNS[q.answer].spot}
                      </p>
                      {chosen && chosen !== q.answer && (
                        <p className="text-muted">
                          <span className="font-medium text-ink-2">{PATTERNS[chosen].name}</span> is for: {lower(PATTERNS[chosen].spot)}
                        </p>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          )}
        </motion.section>
      </AnimatePresence>

      <div className="mt-4 flex justify-end">
        <Button ref={nextRef} variant="dsa" disabled={!answered} onClick={onNext}>
          {last ? "See my score" : "Next problem"} <Icon name="arrowRight" />
        </Button>
      </div>
    </div>
  );
}

function Summary({ round, picks, onAgain }: { round: DrillQuestion[]; picks: (PatternId | null)[]; onAgain: () => void }) {
  const reduce = useReducedMotion();
  const score = round.filter((q, k) => picks[k] === q.answer).length;
  const missed = [...new Set(round.filter((q, k) => picks[k] !== q.answer).map((q) => q.answer))];
  const againRef = useRef<HTMLButtonElement>(null);
  useEffect(() => againRef.current?.focus({ preventScroll: true }), []);
  const verdict =
    score === round.length
      ? "Every one spotted. That's interview-ready pattern sense."
      : score >= round.length * 0.7
        ? "Good eye. The ones you missed are listed below with their clue."
        : "Patterns take a few rounds to click. Read the clues below, then go again.";
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass mt-6 rounded-[var(--radius-card)] p-6 sm:p-8"
      role="status"
    >
      <p className={cn("text-center font-display text-5xl font-bold tabular-nums", score >= round.length * 0.7 ? "text-success" : "text-accent-ink")}>
        {score}/{round.length}
      </p>
      <p className="mx-auto mt-3 max-w-md text-center text-sm text-ink-2">{verdict}</p>

      <ol className="mt-6 divide-y divide-line rounded-xl border border-line">
        {round.map((q, k) => {
          const ok = picks[k] === q.answer;
          const item = getDsaItem(q.id);
          return (
            <li key={q.id} className="flex items-center gap-3 px-3 py-2.5 text-sm">
              <span
                className={cn("grid size-[22px] shrink-0 place-items-center rounded-full", ok ? "bg-success text-[#08130d]" : "bg-danger text-white")}
                role="img"
                aria-label={ok ? "right" : "missed"}
              >
                <Icon name={ok ? "check" : "x"} size={12} strokeWidth={3} />
              </span>
              <Link to={`/dsa/p/${q.id}`} className="min-w-0 flex-1 truncate text-ink hover:underline">
                {item?.title ?? q.id}
              </Link>
              <span className="hidden shrink-0 text-xs text-muted sm:inline">{PATTERNS[q.answer].name}</span>
            </li>
          );
        })}
      </ol>

      {missed.length > 0 && (
        <div className="mt-6">
          <h2 className="font-display text-sm font-semibold">Clues to remember</h2>
          <ul className="mt-2 space-y-2 text-sm text-ink-2">
            {missed.map((p) => (
              <li key={p} className="flex gap-2">
                <Icon name="bulb" size={16} className="mt-0.5 shrink-0 text-accent-ink" />
                <span>
                  <span className="font-semibold text-ink">{PATTERNS[p].name}: </span>
                  {PATTERNS[p].spot}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button ref={againRef} variant="dsa" onClick={onAgain}>
          <Icon name="reset" /> Another round
        </Button>
        <ButtonLink to="/dsa" variant="ghost">
          Back to the DSA map
        </ButtonLink>
      </div>
    </motion.div>
  );
}

function CheatSheet() {
  return (
    <details className="glass mt-8 rounded-[var(--radius-card)] p-4 sm:p-5">
      <summary className="cursor-pointer font-display text-sm font-semibold">All {PATTERN_COUNT} techniques and how to spot them</summary>
      <dl className="mt-4 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
        {Object.entries(PATTERNS).map(([id, p]) => (
          <div key={id}>
            <dt className="font-semibold text-ink">{p.name}</dt>
            <dd className="text-ink-2">{p.spot}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}

function lower(s: string) {
  return s.charAt(0).toLowerCase() + s.slice(1);
}
