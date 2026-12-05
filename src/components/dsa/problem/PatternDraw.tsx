import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

/** Draws a printed pattern one character at a time, in reading order (reduced motion: shown at once). */
export function PatternDraw({ text, label = "Watch it draw", className }: { text: string; label?: string; className?: string }) {
  const reduce = useReducedMotion();
  const [run, setRun] = useState(0);
  const rows = useMemo(() => text.replace(/\n+$/, "").split("\n"), [text]);
  const total = rows.reduce((n, r) => n + r.replace(/ /g, "").length, 0);
  const per = Math.min(0.07, 2.4 / Math.max(1, total));
  let k = 0;
  return (
    <figure className={cn("rounded-xl border border-line bg-code p-4", className)}>
      <figcaption className="mb-3 flex items-center justify-between gap-2 text-xs text-muted">
        <span className="font-semibold tracking-wider uppercase">{label}</span>
        {!reduce && (
          <button type="button" onClick={() => setRun((r) => r + 1)} className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 hover:bg-surface-2 hover:text-ink">
            <Icon name="reset" size={12} /> Replay
          </button>
        )}
      </figcaption>
      <pre key={run} aria-label={`The pattern:\n${text}`} className="overflow-x-auto font-mono text-[15px] leading-6 text-ink">
        {rows.map((row, r) => (
          <div key={r} aria-hidden="true" className="min-h-6 whitespace-pre">
            {Array.from(row).map((ch, c) => {
              if (ch === " ") return <span key={c}> </span>;
              const delay = k++ * per;
              return (
                <motion.span
                  key={c}
                  className="inline-block text-dsa-2"
                  initial={reduce ? false : { opacity: 0, scale: 0.3 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay, type: "spring", stiffness: 520, damping: 24 }}
                >
                  {ch}
                </motion.span>
              );
            })}
          </div>
        ))}
      </pre>
    </figure>
  );
}
