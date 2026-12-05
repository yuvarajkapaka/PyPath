import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { python, type RunnerStatus } from "@/python/runner";

/** Friendly loader shown while Pyodide downloads and starts. */
export function PythonLoader({ status, compact }: { status: RunnerStatus; compact?: boolean }) {
  const reduce = useReducedMotion();
  const pct = Math.round(status.progress * 100);

  if (status.phase === "error") {
    return (
      <div role="alert" className="flex flex-col items-start gap-3 p-5">
        <p className="font-medium text-danger">Python couldn't load.</p>
        <p className="text-sm text-muted">
          Check your internet connection. Python is downloaded once, then your browser keeps a copy.
        </p>
        <Button size="sm" variant="secondary" onClick={() => python.retry()}>
          <Icon name="reset" size={14} /> Try again
        </Button>
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className={compact ? "flex items-center gap-3 px-4 py-3" : "flex flex-col items-center gap-4 px-6 py-8 text-center"}
    >
      {/* Two "python" dots chasing each other */}
      <div className="relative size-10 shrink-0" aria-hidden="true">
        {[0, 1].map((i) => (
          <motion.span
            key={i}
            className="absolute inset-0 m-auto size-3 rounded-full"
            style={{ background: i === 0 ? "var(--primary-2)" : "var(--accent)" }}
            animate={reduce ? undefined : { x: [0, 12, 0, -12, 0], y: [-12, 0, 12, 0, -12], scale: [1, 0.85, 1, 0.85, 1] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut", delay: i * 0.7 }}
          />
        ))}
      </div>
      <div className={compact ? "min-w-0 flex-1" : "w-full max-w-xs"}>
        <div className="mb-2 flex items-baseline justify-between gap-3 text-sm">
          <span className="font-medium text-ink">{status.label || "Getting Python ready"}…</span>
          <span className="font-mono text-xs text-muted tabular-nums">{pct}%</span>
        </div>
        <div
          className="h-1.5 overflow-hidden rounded-full bg-surface-2"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
          aria-label="Python loading progress"
        >
          <motion.div
            className="h-full origin-left rounded-full"
            style={{ background: "linear-gradient(90deg, var(--primary), var(--primary-2), var(--accent))" }}
            initial={false}
            animate={{ scaleX: Math.max(0.03, status.progress) }}
            transition={{ type: "spring", stiffness: 90, damping: 20 }}
          />
        </div>
        {!compact && !status.restarting && (
          <p className="mt-3 text-xs text-muted">The first visit downloads about 6&nbsp;MB. After that it's instant.</p>
        )}
      </div>
    </div>
  );
}
