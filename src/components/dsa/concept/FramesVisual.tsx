import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Icon } from "@/components/ui/Icon";
import type { FramesConceptVisual } from "@/data/dsa/content-types";
import { cn } from "@/lib/cn";

/** A pre-scripted animation: a row of cells with highlights, dimmed cells and pointer arrows, frame by frame. */
export function FramesVisual({ visual }: { visual: FramesConceptVisual }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const frames = visual.frames;
  const f = frames[i];
  const last = frames.length - 1;

  useEffect(() => {
    if (!playing) return;
    if (i >= last) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setI((n) => n + 1), reduce ? 2200 : 1500);
    return () => clearTimeout(t);
  }, [playing, i, last, reduce]);

  const pointerAt = (k: number) => Object.entries(f.pointers ?? {}).filter(([, idx]) => idx === k).map(([name]) => name);

  return (
    <figure className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-code">
      <figcaption className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5 text-xs">
        <span className="font-semibold tracking-wider text-muted uppercase">{visual.title}</span>
        <span className="font-mono text-muted tabular-nums">
          {i + 1} / {frames.length}
        </span>
      </figcaption>
      <div className="flex min-h-36 items-start justify-center overflow-x-auto px-4 pt-8 pb-4">
        <div className="flex gap-2">
          {f.cells.map((cell, k) => {
            const hi = f.highlight?.includes(k);
            const dim = f.dim?.includes(k);
            const ptrs = pointerAt(k);
            return (
              <div key={k} className="flex w-12 flex-col items-center gap-1.5 sm:w-14">
                <motion.div
                  layout={!reduce}
                  animate={{ scale: hi && !reduce ? 1.08 : 1, opacity: dim ? 0.35 : 1 }}
                  transition={{ type: "spring", stiffness: 420, damping: 26 }}
                  className={cn(
                    "grid size-12 place-items-center rounded-xl border font-mono text-lg font-semibold sm:size-14",
                    hi ? "border-dsa bg-dsa/20 text-ink shadow-[0_0_0_3px_color-mix(in_oklab,var(--dsa)_25%,transparent)]" : "border-line-2 bg-surface text-ink-2",
                  )}
                >
                  {cell}
                </motion.div>
                <span className="font-mono text-[10px] text-muted">{k}</span>
                <div className="flex h-10 flex-col items-center">
                  {ptrs.map((name) => (
                    <motion.span
                      key={name}
                      layoutId={reduce ? undefined : `ptr-${visual.title}-${name}`}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="flex flex-col items-center text-dsa-2"
                    >
                      <Icon name="arrowRight" size={13} className="-rotate-90" />
                      <span className="font-mono text-[11px] font-semibold whitespace-nowrap">{name}</span>
                    </motion.span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <p aria-live="polite" className="min-h-12 border-t border-line px-4 py-3 text-center text-sm text-ink">
        {f.caption}
      </p>
      <div className="flex items-center justify-center gap-2 border-t border-line px-4 py-2.5">
        <button type="button" onClick={() => setI((n) => Math.max(0, n - 1))} disabled={i === 0} aria-label="Previous step" className="grid size-9 place-items-center rounded-lg text-ink-2 hover:bg-surface-2 disabled:opacity-40">
          <Icon name="arrowLeft" size={16} />
        </button>
        <button
          type="button"
          onClick={() => {
            if (i >= last) setI(0);
            setPlaying((p) => !p || i >= last);
          }}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-dsa/15 px-3.5 text-sm font-semibold text-dsa-2 hover:bg-dsa/25"
        >
          <Icon name={playing ? "pause" : i >= last ? "reset" : "play"} size={14} /> {playing ? "Pause" : i >= last ? "Replay" : "Play"}
        </button>
        <button type="button" onClick={() => setI((n) => Math.min(last, n + 1))} disabled={i === last} aria-label="Next step" className="grid size-9 place-items-center rounded-lg text-ink-2 hover:bg-surface-2 disabled:opacity-40">
          <Icon name="arrowRight" size={16} />
        </button>
      </div>
    </figure>
  );
}
