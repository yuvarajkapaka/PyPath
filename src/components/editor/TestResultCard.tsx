import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { DrawCheck } from "@/components/ui/DrawCheck";
import { CountUp } from "@/components/ui/CountUp";
import { Icon } from "@/components/ui/Icon";
import { softSpring, spring } from "@/lib/motion";
import { burst } from "@/lib/confetti";
import type { TestReport } from "@/python/protocol";

export function isPass(report: TestReport | undefined) {
  return !!report && report.failures.length === 0 && report.passed === report.total;
}

export function TestResultCard({ report, reward }: { report: TestReport; reward?: number }) {
  const passed = isPass(report);
  const ref = useRef<HTMLDivElement>(null);

  // Confetti is for the first solve (when XP is earned). Re-checking a solved exercise
  // just gets the quiet tick, so the burst keeps meaning something.
  const firstSolve = passed && !!reward;
  useEffect(() => {
    if (firstSolve) {
      const t = setTimeout(() => burst(ref.current), 250);
      return () => clearTimeout(t);
    }
  }, [firstSolve]);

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
        <DrawCheck size={38} className="shrink-0 text-success" />
        <div className="min-w-0 flex-1">
          <p className="font-display font-semibold text-success">Correct! All checks passed.</p>
          <p className="text-sm text-ink-2">
            {report.total} of {report.total} hidden checks passed.
          </p>
        </div>
        {reward ? (
          <motion.div
            initial={{ scale: 0.7, opacity: 0, y: 8 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.45 }}
            className="shrink-0 rounded-xl border border-accent/40 bg-accent/15 px-3 py-1.5 font-display text-lg font-bold text-accent-ink"
          >
            <CountUp value={reward} prefix="+" suffix=" XP" />
          </motion.div>
        ) : null}
      </motion.div>
    );
  }
  return (
    <motion.div
      role="alert"
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ ...softSpring, delay: 0.15 }}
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
      <ul className="space-y-1.5">
        {report.failures.slice(0, 3).map((f, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 + i * 0.06 }}
            className="flex gap-2 text-sm text-ink-2"
          >
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-danger" />
            <span>{f.message}</span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
