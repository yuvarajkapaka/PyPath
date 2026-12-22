import { useEffect, useLayoutEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { DrawCheck } from "@/components/ui/DrawCheck";
import { CountUp } from "@/components/ui/CountUp";
import { Icon } from "@/components/ui/Icon";
import { softSpring, spring } from "@/lib/motion";
import { burst } from "@/lib/confetti";
import { expectXpFlight, flyXp } from "@/lib/xpFlight";
import type { TestReport } from "@/python/protocol";
import { cn } from "@/lib/cn";
import { MistakeHint } from "./MistakeHint";

/** Seconds between two ticks: the whole run stays under ~0.6s however many checks there are. */
function tickGap(n: number) {
  return Math.min(0.11, Math.max(0.045, 0.55 / Math.max(n, 1)));
}

/**
 * One cell per hidden check, lighting up green or red in order, like a test runner.
 * Returns nothing visible for reports without per-check results.
 */
function CheckTicks({ report, gap }: { report: TestReport; gap: number }) {
  const results = report.results ?? [];
  if (results.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-1" aria-hidden="true">
      {results.map((ok, i) => (
        <motion.span
          key={i}
          className={cn("h-1.5 w-4 rounded-full", ok ? "bg-success" : "bg-danger")}
          initial={{ opacity: 0.25, scaleY: 0.6, backgroundColor: "var(--line-2)" }}
          animate={{ opacity: 1, scaleY: 1, backgroundColor: ok ? "var(--success)" : "var(--danger)" }}
          transition={{ delay: i * gap, duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </div>
  );
}

export function isPass(report: TestReport | undefined) {
  return !!report && report.failures.length === 0 && report.passed === report.total;
}

export function TestResultCard({ report, reward }: { report: TestReport; reward?: number }) {
  const passed = isPass(report);
  const ref = useRef<HTMLDivElement>(null);
  const chipRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const n = report.results?.length ?? 0;
  const gap = reduce ? 0 : tickGap(n);
  // When the last check has lit up, the verdict arrives.
  const settle = n ? n * gap + 0.12 : 0;

  // Confetti and the XP flight are for the first solve (when XP is earned). Re-checking a
  // solved exercise just gets the quiet tick, so the burst keeps meaning something.
  const firstSolve = passed && !!reward;
  useLayoutEffect(() => {
    if (firstSolve) expectXpFlight();
  }, [firstSolve]);
  useEffect(() => {
    if (!firstSolve) return;
    const ms = settle * 1000;
    const t1 = setTimeout(() => burst(ref.current), ms + 250);
    const t2 = setTimeout(() => flyXp(chipRef.current, reward!), ms + 1100);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [firstSolve, settle, reward]);

  if (passed) {
    return (
      <motion.div
        ref={ref}
        role="status"
        initial={{ opacity: 0, y: 14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={softSpring}
        className="flex items-center gap-3 rounded-2xl border border-success/30 bg-success/[0.08] p-4"
      >
        <DrawCheck size={38} className="shrink-0 text-success" delay={settle} />
        <div className="min-w-0 flex-1">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: settle, duration: 0.2 }}
            className="font-display font-semibold text-success"
          >
            Correct! All checks passed.
          </motion.p>
          <p className="text-sm text-ink-2">
            {report.total} of {report.total} hidden checks passed.
          </p>
          <div className="mt-2">
            <CheckTicks report={report} gap={gap} />
          </div>
        </div>
        {reward ? (
          <motion.div
            ref={chipRef}
            initial={{ scale: 0.7, opacity: 0, y: 8 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ ...spring, delay: settle + 0.3 }}
            className="shrink-0 rounded-xl border border-accent/40 bg-accent/15 px-3 py-1.5 font-display text-lg font-bold text-accent-ink"
          >
            <CountUp value={reward} prefix="+" suffix=" XP" />
          </motion.div>
        ) : null}
      </motion.div>
    );
  }
  const hint = report.failures.find((f) => f.hint)?.hint;
  return (
    <motion.div
      role="alert"
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={softSpring}
      className="rounded-2xl border border-danger/30 bg-danger/[0.07] p-4"
    >
      <div className="mb-2 flex items-center gap-2">
        <span className="grid size-7 place-items-center rounded-lg bg-danger/15 text-danger">
          <Icon name="x" size={16} />
        </span>
        <p className="font-display font-semibold text-ink">Not quite yet</p>
        <span className="ml-auto font-mono text-xs text-muted">
          {report.passed}/{report.total} checks passed
        </span>
      </div>
      <div className="mb-3">
        <CheckTicks report={report} gap={gap} />
      </div>
      <ul className="space-y-1.5">
        {report.failures.slice(0, 3).map((f, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: settle + 0.1 + i * 0.06 }}
            className="flex gap-2 text-sm text-ink-2"
          >
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-danger" />
            <span>{f.message}</span>
          </motion.li>
        ))}
      </ul>
      {hint && (
        <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: settle + 0.25 }}>
          <MistakeHint text={hint} className="mt-3" />
        </motion.div>
      )}
    </motion.div>
  );
}
