import { Link } from "react-router";
import { motion, useReducedMotion } from "motion/react";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { DifficultyPill } from "@/components/dsa/bits";
import { DSA_ITEMS, DSA_STEPS, type DsaItem } from "@/data/dsa";
import { counted, reviewCounts, reviewQueue, stepProgress } from "@/lib/dsa";
import { REVIEW_DAYS, statusOf, type DsaItemProgress } from "@/store/dsaStore";
import { dayKey } from "@/store/progressStore";

const DIFFS = ["Easy", "Medium", "Hard"] as const;
const DIFF_BAR = { Easy: "bg-success", Medium: "bg-accent", Hard: "bg-danger" } as const;

function daysLate(due: string, today: string) {
  const [ay, am, ad] = due.split("-").map(Number);
  const [by, bm, bd] = today.split("-").map(Number);
  return Math.round((Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / 86_400_000);
}

function ago(ms: number) {
  const s = Math.max(0, Math.round((Date.now() - ms) / 1000));
  if (s < 60) return "just now";
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  const d = Math.round(h / 24);
  return d === 1 ? "yesterday" : `${d} days ago`;
}

/** DSA dashboard: totals by difficulty, steps cleared, the review queue and recent submissions. */
export function DsaDashboard({ items }: { items: Record<string, DsaItemProgress> }) {
  const reduce = useReducedMotion();
  const today = dayKey();
  const problems = DSA_ITEMS.filter((it) => counted(it) && it.kind === "problem");
  const byDiff = DIFFS.map((d) => {
    const list = problems.filter((it) => it.difficulty === d);
    return { d, total: list.length, solved: list.filter((it) => statusOf(items[it.id]) === "solved").length };
  });
  const stepsWithItems = DSA_STEPS.filter((s) => stepProgress(s, items).total > 0);
  const cleared = stepsWithItems.filter((s) => stepProgress(s, items).done).length;
  const due = reviewQueue(items, today);
  const { later, mastered } = reviewCounts(items, today);
  const recent = DSA_ITEMS.flatMap((it) => (items[it.id]?.attempts ?? []).map((a) => ({ it, a })))
    .sort((x, y) => y.a.at - x.a.at)
    .slice(0, 5);

  return (
    <motion.section
      aria-labelledby="dsa-dash-title"
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="mb-10 grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]"
    >
      <h2 id="dsa-dash-title" className="sr-only">
        Your DSA progress
      </h2>

      {/* ---------------------------------------------- left: difficulty + steps */}
      <div className="glass rounded-[var(--radius-card)] p-5">
        <p className="text-xs font-semibold tracking-wider text-dsa-2 uppercase">Problems solved</p>
        <ul className="mt-4 space-y-3.5">
          {byDiff.map(({ d, total, solved }) => (
            <li key={d}>
              <div className="flex items-center justify-between gap-2 text-sm">
                <DifficultyPill difficulty={d} />
                <span className="text-ink-2 tabular-nums">
                  <span className="font-semibold text-ink">{solved}</span> / {total}
                </span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-surface-2" role="presentation">
                <motion.div
                  className={`h-full origin-left rounded-full ${DIFF_BAR[d]}`}
                  initial={reduce ? false : { scaleX: 0 }}
                  animate={{ scaleX: total ? solved / total : 0 }}
                  transition={{ type: "spring", stiffness: 120, damping: 22 }}
                />
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-5 grid grid-cols-3 gap-2 text-center">
          <Stat label="Steps cleared" value={`${cleared}/${stepsWithItems.length}`} />
          <Stat label="In review" value={String(due.length + later)} />
          <Stat label="Mastered" value={String(mastered)} />
        </div>
      </div>

      {/* ---------------------------------------------- right: reviews + recent */}
      <div className="grid gap-4">
        <div className="glass rounded-[var(--radius-card)] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="flex items-center gap-2 text-xs font-semibold tracking-wider text-dsa-2 uppercase">
              <Icon name="clock" size={14} /> Due for review
            </p>
            {due.length > 0 && (
              <ButtonLink to={`/dsa/p/${due[0].id}`} size="sm" variant="dsa">
                Start reviewing <Icon name="arrowRight" />
              </ButtonLink>
            )}
          </div>
          {due.length === 0 ? (
            <p className="mt-3 text-sm text-muted">
              Nothing to review today. Each problem you solve comes back after {REVIEW_DAYS.join(", ").replace(/, (\d+)$/, " and $1")} days. Solve it again from memory to
              move it on.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-line">
              {due.slice(0, 5).map((it) => (
                <ReviewRow key={it.id} item={it} late={daysLate(items[it.id].review!.due, today)} stage={items[it.id].review!.stage} />
              ))}
              {due.length > 5 && <li className="pt-2 text-sm text-muted">and {due.length - 5} more</li>}
            </ul>
          )}
        </div>

        <div className="glass rounded-[var(--radius-card)] p-5">
          <p className="text-xs font-semibold tracking-wider text-dsa-2 uppercase">Recent submissions</p>
          {recent.length === 0 ? (
            <p className="mt-3 text-sm text-muted">Your submissions will show up here.</p>
          ) : (
            <ul className="mt-3 space-y-2">
              {recent.map(({ it, a }) => (
                <li key={`${it.id}-${a.at}`} className="flex items-center gap-2.5 text-sm">
                  <Icon
                    name={a.ok ? "check" : a.tle ? "clock" : "x"}
                    size={15}
                    strokeWidth={3}
                    className={a.ok ? "text-success" : a.tle ? "text-accent-ink" : "text-danger"}
                  />
                  <Link to={`/dsa/p/${it.id}`} className="min-w-0 flex-1 truncate text-ink hover:underline">
                    {it.title}
                  </Link>
                  <span className="shrink-0 text-muted tabular-nums">
                    {a.passed}/{a.total} · {ago(a.at)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </motion.section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-surface-2/60 px-2 py-2.5">
      <p className="font-display text-xl font-semibold text-ink tabular-nums">{value}</p>
      <p className="mt-0.5 text-[11.5px] text-muted">{label}</p>
    </div>
  );
}

function ReviewRow({ item, late, stage }: { item: DsaItem; late: number; stage: number }) {
  return (
    <li className="flex items-center gap-3 py-2">
      <Link to={`/dsa/p/${item.id}`} className="min-w-0 flex-1 truncate text-[15px] text-ink hover:underline">
        {item.title}
      </Link>
      <span className="hidden text-xs text-muted sm:inline">Review {stage + 1} of {REVIEW_DAYS.length}</span>
      <span className={late > 0 ? "text-xs font-medium text-accent-ink" : "text-xs font-medium text-dsa-2"}>
        {late > 0 ? `${late} day${late === 1 ? "" : "s"} late` : "today"}
      </span>
    </li>
  );
}
