import { Link, useParams, useSearchParams } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { Segmented } from "@/components/ui/Segmented";
import { Icon } from "@/components/ui/Icon";
import { XpRing } from "@/components/game/XpRing";
import { DsaSearch } from "@/components/dsa/DsaSearch";
import { ItemRow } from "@/components/dsa/ItemRow";
import { STATUS_LABEL } from "@/components/dsa/bits";
import { hasPrimer } from "@/data/dsa/primers";
import { DSA_ITEMS, DSA_STEPS, getDsaStep } from "@/data/dsa";
import type { DsaDifficulty, DsaItem } from "@/data/dsa/types";
import { counted, stepProgress } from "@/lib/dsa";
import { statusOf, useDsa, type DsaStatus } from "@/store/dsaStore";
import { cn } from "@/lib/cn";
import NotFound from "@/pages/NotFound";
import { useFlightLanding } from "@/hooks/useFlightLanding";

type DiffFilter = "all" | DsaDifficulty;
type StatusFilter = "all" | DsaStatus;
const DIFFS: DiffFilter[] = ["all", "Easy", "Medium", "Hard"];
const STATUSES: StatusFilter[] = ["all", "not-started", "attempted", "solved", "revisit"];

export default function DsaStepPage() {
  const { slug } = useParams();
  const step = getDsaStep(slug);
  const items = useDsa((s) => s.items);
  const [params, setParams] = useSearchParams();
  const stationRef = useFlightLanding(`dsa-station-${step?.n ?? 0}`);
  if (!step) return <NotFound />;

  const diff = (DIFFS.includes(params.get("diff") as DiffFilter) ? params.get("diff") : "all") as DiffFilter;
  const status = (STATUSES.includes(params.get("status") as StatusFilter) ? params.get("status") : "all") as StatusFilter;
  const starred = params.get("starred") === "1";
  const concepts = params.get("concepts") === "1";
  const filtering = diff !== "all" || status !== "all" || starred || concepts;

  const set = (key: string, value: string | null) => {
    const next = new URLSearchParams(params);
    if (value === null) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  const keep = (it: DsaItem) => {
    if (!filtering) return true;
    if (it.optional || it.redirect) return false;
    if (diff !== "all" && it.difficulty !== diff) return false;
    if (status !== "all" && statusOf(items[it.id]) !== status) return false;
    if (starred && !items[it.id]?.starred) return false;
    if (concepts && it.kind !== "concept") return false;
    return true;
  };

  const all = DSA_ITEMS.filter((it) => it.step === step.n);
  const p = stepProgress(step, items);
  const split = (["Easy", "Medium", "Hard"] as const).map((d) => {
    const list = all.filter((it) => counted(it) && it.difficulty === d);
    return { d, total: list.length, solved: list.filter((it) => statusOf(items[it.id]) === "solved").length };
  });
  const prev = DSA_STEPS[step.n - 2];
  const next = DSA_STEPS[step.n];
  const topics = step.topics
    .map((t) => ({ title: t.title, items: all.filter((it) => it.topic === t.title && keep(it)) }))
    .filter((t) => t.items.length > 0);

  return (
    <Container className="pt-8">
      <Link to="/dsa" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink">
        <Icon name="arrowRight" size={15} className="rotate-180" /> DSA metro
      </Link>

      <header className="mt-5 flex flex-wrap items-center gap-5">
        <div ref={stationRef} className="grid size-[84px] shrink-0 place-items-center rounded-full bg-elev shadow-xl">
          <XpRing progress={p.progress} size={84} stroke={6} from="var(--dsa)" to="var(--dsa-2)" label={`${p.solved} of ${p.total} done`}>
            <span className="font-display text-2xl font-bold">{step.n}</span>
          </XpRing>
        </div>
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.08 }} className="min-w-0 flex-1">
          <p className="font-mono text-xs font-semibold tracking-wider text-dsa-2 uppercase">Step {step.n} of 20</p>
          <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{step.title}</h1>
          <p className="mt-2 max-w-2xl text-ink-2">{step.blurb}</p>
        </motion.div>
      </header>

      {p.total > 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} className="mt-6 flex flex-wrap gap-2 text-sm">
          <span className="rounded-xl border border-line bg-surface px-3 py-1.5 text-ink-2">
            <b className="text-ink tabular-nums">{p.solved}</b> / {p.total} done
          </span>
          {split
            .filter((s) => s.total)
            .map((s) => (
              <span key={s.d} className="rounded-xl border border-line bg-surface px-3 py-1.5 text-ink-2">
                {s.d} <b className="text-ink tabular-nums">{s.solved}</b>/{s.total}
              </span>
            ))}
        </motion.div>
      )}

      {hasPrimer(step.n) && <PrimerCard slug={step.slug} read={!!items[`primer-s${String(step.n).padStart(2, "0")}`]?.solvedAt} />}

      <div className="mt-8 grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-start">
        <div className="flex flex-col gap-3">
          <div className="-mx-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
            <Segmented<DiffFilter>
              value={diff}
              label="Difficulty"
              layoutId="dsa-diff"
              onChange={(v) => set("diff", v === "all" ? null : v)}
              options={DIFFS.map((d) => ({ value: d, label: d === "all" ? "All levels" : d }))}
            />
          </div>
          <div className="-mx-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
            <Segmented<StatusFilter>
              value={status}
              label="Status"
              layoutId="dsa-status"
              onChange={(v) => set("status", v === "all" ? null : v)}
              options={STATUSES.map((s) => ({ value: s, label: s === "all" ? "Any status" : STATUS_LABEL[s] }))}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <Toggle on={starred} onClick={() => set("starred", starred ? null : "1")} icon="star">
              Revision only
            </Toggle>
            <Toggle on={concepts} onClick={() => set("concepts", concepts ? null : "1")} icon="bulb">
              Concepts only
            </Toggle>
            {filtering && (
              <button type="button" onClick={() => setParams({}, { replace: true })} className="px-2 text-sm text-muted underline-offset-4 hover:text-ink hover:underline">
                Clear filters
              </button>
            )}
          </div>
        </div>
        <DsaSearch />
      </div>

      <div className="mt-8 space-y-6">
        {step.emptyNote && (
          <div className="glass rounded-[var(--radius-card)] p-6 text-center">
            <p className="font-display text-lg font-semibold">Coming soon</p>
            <p className="mt-1 text-sm text-ink-2">{step.emptyNote}</p>
          </div>
        )}
        <AnimatePresence mode="popLayout" initial={false}>
          {topics.map((t) => (
            <motion.section
              key={t.title}
              layout="position"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              aria-labelledby={`topic-${slugify(t.title)}`}
              className="glass rounded-[var(--radius-card)] p-2 sm:p-3"
            >
              <h2 id={`topic-${slugify(t.title)}`} className="flex items-baseline justify-between gap-3 px-3 pt-2 pb-1">
                <span className="font-display text-base font-semibold">{t.title}</span>
                <span className="text-xs text-muted tabular-nums">
                  {t.items.filter((it) => statusOf(items[it.id]) === "solved").length}/{t.items.filter(counted).length}
                </span>
              </h2>
              <ul className="divide-y divide-line">
                {t.items.map((it) => (
                  <ItemRow key={it.id} item={it} />
                ))}
              </ul>
            </motion.section>
          ))}
        </AnimatePresence>
        {filtering && topics.length === 0 && (
          <div className="glass rounded-[var(--radius-card)] p-8 text-center">
            <p className="font-display text-lg font-semibold">Nothing matches these filters</p>
            <button type="button" onClick={() => setParams({}, { replace: true })} className="mt-3 text-sm font-medium text-dsa-2 underline-offset-4 hover:underline">
              Clear filters
            </button>
          </div>
        )}
      </div>

      <nav aria-label="Other steps" className="mt-10 flex flex-wrap justify-between gap-3">
        {prev ? (
          <Link to={`/dsa/step/${prev.slug}`} className="glass flex items-center gap-2 rounded-xl px-4 py-3 text-sm hover:border-line-2">
            <Icon name="arrowRight" size={15} className="rotate-180 text-muted" />
            <span>
              <span className="block text-xs text-muted">Step {prev.n}</span>
              {prev.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={`/dsa/step/${next.slug}`} className="glass flex items-center gap-2 rounded-xl px-4 py-3 text-right text-sm hover:border-line-2">
            <span>
              <span className="block text-xs text-muted">Step {next.n}</span>
              {next.title}
            </span>
            <Icon name="arrowRight" size={15} className="text-muted" />
          </Link>
        )}
      </nav>
    </Container>
  );
}

function Toggle({ on, onClick, icon, children }: { on: boolean; onClick: () => void; icon: "star" | "bulb"; children: string }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cn(
        "inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-sm font-medium transition-colors",
        on ? "border-dsa/60 bg-dsa/15 text-ink" : "border-line bg-surface text-ink-2 hover:border-line-2 hover:text-ink",
      )}
    >
      <Icon name={icon} size={15} className={on ? "text-dsa-2" : "text-muted"} fill={on && icon === "star" ? "currentColor" : "none"} />
      {children}
    </button>
  );
}

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/** "Start here": the step primer teaches the ideas and maps every problem to its technique. */
function PrimerCard({ slug, read }: { slug: string; read: boolean }) {
  return (
    <Link
      to={`/dsa/step/${slug}/primer`}
      className="glass group mt-6 flex items-center gap-4 rounded-[var(--radius-card)] border-dsa/30 p-4 transition-colors hover:border-dsa/60 sm:p-5"
    >
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-dsa/15 text-dsa-2">
        <Icon name={read ? "check" : "book"} size={20} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-mono text-[11px] font-semibold tracking-wider text-dsa-2 uppercase">{read ? "Primer read" : "Start here"}</span>
        <span className="block font-display text-lg font-semibold text-ink">Learn the ideas first</span>
        <span className="block text-sm text-ink-2">The techniques this step needs, with a guide to how each problem is solved. Then practise directly.</span>
      </span>
      <Icon name="arrowRight" size={18} className="shrink-0 text-muted transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
