import { useMemo } from "react";
import { motion } from "motion/react";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { dueReviews, lessonReview, REVIEW_MASTERED, useProgress } from "@/store/progressStore";
import { dayKey } from "@/lib/spaced";
import { REVIEW_SESSION } from "@/lib/review";
import { spring } from "@/lib/motion";
import { cn } from "@/lib/cn";

/** "Tomorrow", "in 3 days" or a short date. */
export function whenText(due: string, today = dayKey()) {
  const [y, m, d] = due.split("-").map(Number);
  const [ty, tm, td] = today.split("-").map(Number);
  const days = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(ty, tm - 1, td)) / 86_400_000);
  if (days <= 0) return "today";
  if (days === 1) return "tomorrow";
  if (days < 7) return `in ${days} days`;
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

/** Review counts for the cards: due now, mastered, and the next due day when nothing is due. */
export function useReviewSummary() {
  const completed = useProgress((s) => s.completed);
  const reviews = useProgress((s) => s.reviews);
  return useMemo(() => {
    const s = { completed, reviews };
    const today = dayKey();
    const due = dueReviews(s, today);
    const states = Object.keys(completed).map((id) => lessonReview(s, id)!);
    const mastered = states.filter((r) => r.stage >= REVIEW_MASTERED).length;
    const next = states
      .filter((r) => r.stage < REVIEW_MASTERED && r.due > today)
      .map((r) => r.due)
      .sort()[0];
    return { due: due.length, finished: states.length, mastered, next };
  }, [completed, reviews]);
}

/**
 * The daily review prompt for the Learn and Progress pages. Loud when lessons are due,
 * a quiet one-liner when everything is fresh, and nothing before the first lesson is finished.
 */
export function ReviewCard({ className }: { className?: string }) {
  const { due, finished, mastered, next } = useReviewSummary();
  if (finished === 0) return null;
  if (due === 0) {
    return (
      <p className={cn("flex flex-wrap items-center gap-2 rounded-xl border border-line bg-surface px-3.5 py-2.5 text-sm text-ink-2", className)}>
        <Icon name="check" size={15} strokeWidth={3} className="text-success" />
        <span>
          <span className="font-semibold text-ink">Reviews are all caught up.</span>{" "}
          {next ? `The next one is due ${whenText(next)}.` : "Every finished lesson is mastered."}
        </span>
        {mastered > 0 && <span className="ml-auto text-xs text-muted">{mastered} mastered</span>}
      </p>
    );
  }
  const count = Math.min(due, REVIEW_SESSION);
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={spring}
      className={cn(
        "relative flex flex-wrap items-center gap-4 overflow-hidden rounded-2xl border border-accent/35 bg-[linear-gradient(120deg,color-mix(in_oklab,var(--accent)_14%,transparent),color-mix(in_oklab,var(--primary-2)_8%,transparent))] p-4 sm:p-5",
        className,
      )}
    >
      <div className="pointer-events-none absolute -top-12 -right-10 size-40 rounded-full bg-accent/15 blur-3xl" />
      <span className="relative grid size-12 shrink-0 place-items-center rounded-2xl bg-[linear-gradient(135deg,var(--accent),color-mix(in_oklab,var(--accent)_50%,var(--primary-2)))] text-[#1a1400] shadow-[0_8px_20px_-8px_var(--accent)]">
        <Icon name="reset" size={22} strokeWidth={2.2} />
        <span className="absolute -top-1.5 -right-1.5 grid min-w-5 place-items-center rounded-full bg-danger px-1 font-mono text-[11px] font-bold text-white ring-2 ring-bg">
          {due}
        </span>
      </span>
      <div className="relative min-w-0 flex-1">
        <p className="text-xs font-semibold tracking-[0.14em] text-accent-ink uppercase">Daily review</p>
        <p className="font-semibold text-ink">
          {due === 1 ? "1 finished lesson is ready for a quick refresh." : `${due} finished lessons are ready for a quick refresh.`}
        </p>
        <p className="text-sm text-muted">
          {count * 2} questions, about {Math.max(1, Math.round(count * 0.7))} min. Each lesson you remember earns 10 XP and comes back later.
        </p>
      </div>
      <ButtonLink to="/review" variant="accent" className="relative">
        Start review <Icon name="arrowRight" size={16} />
      </ButtonLink>
    </motion.div>
  );
}
