import { memo, useEffect, useMemo, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { OutputLine } from "@/hooks/usePython";
import type { RunResult } from "@/python/protocol";
import type { RunnerStatus } from "@/python/runner";
import { toFriendly } from "@/python/friendlyErrors";
import { PythonLoader } from "./PythonLoader";
import { ErrorCard, TimeoutCard } from "./ErrorCard";
import { TestResultCard } from "./TestResultCard";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

const ANIMATE_LIMIT = 150;

/** One output line. Memoised so long outputs don't re-render every row. delay < 0 = no animation. */
const Line = memo(function Line({ line, delay }: { line: OutputLine; delay: number }) {
  const cls = cn(
    "min-h-[1.65em] break-words whitespace-pre-wrap",
    line.kind === "err" && "text-danger",
    line.kind === "info" && "text-accent-ink italic",
  );
  const body = (
    <>
      {line.text}
      {line.kind === "input" && (
        <span className="rounded bg-primary/20 px-1 text-primary-2" title="From the Input box">
          {line.value}
        </span>
      )}
    </>
  );
  if (delay < 0) return <div className={cls}>{body}</div>;
  return (
    <motion.div
      initial={{ opacity: 0, x: -6 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.18, delay }}
      className={cls}
    >
      {body}
    </motion.div>
  );
});

function StatusChip({ status, running, result }: { status: RunnerStatus; running: boolean; result: RunResult | null }) {
  let text = "Ready";
  let tone = "bg-success";
  if (status.phase === "loading") {
    text = status.restarting ? "Restarting" : "Loading Python";
    tone = "bg-accent animate-pulse";
  } else if (status.phase === "error") {
    text = "Offline";
    tone = "bg-danger";
  } else if (running) {
    text = "Running";
    tone = "bg-primary-2 animate-pulse";
  } else if (result?.ms !== undefined && result.status !== "timeout") {
    text = `Finished in ${result.ms} ms`;
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-muted">
      <span className={cn("size-1.5 rounded-full", tone)} />
      {text}
    </span>
  );
}

export function OutputPanel({
  lines,
  result,
  running,
  status,
  emptyText = "Run your code to see the output here.",
  className,
  maxHeight = 320,
  hideTests,
  passReward,
}: {
  passReward?: number;
  lines: OutputLine[];
  result: RunResult | null;
  running: boolean;
  status: RunnerStatus;
  emptyText?: string;
  className?: string;
  maxHeight?: number;
  hideTests?: boolean;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const seen = useRef(0);
  // Lines from index `firstNew` on are new since the last render: they animate in, one after another.
  const firstNew = lines.length < seen.current ? 0 : seen.current;
  useEffect(() => {
    seen.current = lines.length;
  });

  // Keep the newest line in view while output streams in.
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines.length]);

  const friendly = useMemo(() => (result?.error ? toFriendly(result.error) : null), [result]);
  const waitingForPython = (status.phase === "loading" || status.phase === "error") && (running || !result);
  const showLoader = waitingForPython && lines.length === 0 && (running || status.phase === "error");

  return (
    <section aria-label="Output" className={cn("glass overflow-hidden rounded-[var(--radius-card)]", className)}>
      <header className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
        <h3 className="flex items-center gap-2 font-sans text-sm font-semibold tracking-normal text-ink-2">
          <Icon name="terminal" size={15} /> Output
        </h3>
        <StatusChip status={status} running={running} result={result} />
      </header>

      {showLoader ? (
        <PythonLoader status={status} />
      ) : (
        <div ref={scroller} className="overflow-y-auto px-4 py-3" style={{ maxHeight }} aria-live="polite">
          {lines.length === 0 && !running && !result && <p className="py-4 text-sm text-muted">{emptyText}</p>}
          {lines.length === 0 && running && <p className="py-1 font-mono text-sm text-muted">…</p>}
          {lines.length === 0 && result?.status === "ok" && (
            <p className="py-1 text-sm text-muted italic">Your code ran, but it didn't print anything.</p>
          )}
          <div className="font-mono text-[13.5px] leading-[1.65]">
            {lines.map((line, i) => (
              <Line
                key={line.id}
                line={line}
                delay={i >= firstNew && lines.length <= ANIMATE_LIMIT ? Math.min((i - firstNew) * 0.035, 0.5) : -1}
              />
            ))}
          </div>
        </div>
      )}

      <AnimatePresence>
        {result && (result.status === "timeout" || result.status === "stopped") ? (
          <div key="timeout" className="px-4 pb-4">
            <TimeoutCard stopped={result.status === "stopped"} />
          </div>
        ) : null}
        {friendly ? (
          <div key="error" className="px-4 pb-4">
            <ErrorCard error={friendly} />
          </div>
        ) : null}
        {result?.tests && !hideTests ? (
          <div key="tests" className="px-4 pb-4">
            <TestResultCard report={result.tests} reward={passReward} />
          </div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
