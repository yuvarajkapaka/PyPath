import { motion, useReducedMotion } from "motion/react";
import type { DsaDifficulty, DsaTier } from "@/data/dsa/types";
import type { DsaStatus } from "@/store/dsaStore";
import { Icon } from "@/components/ui/Icon";
import { spring } from "@/lib/motion";
import { cn } from "@/lib/cn";

const DIFF_STYLE: Record<DsaDifficulty, string> = {
  Easy: "text-success border-success/30 bg-success/10",
  Medium: "text-accent-ink border-accent/35 bg-accent/10",
  Hard: "text-danger border-danger/30 bg-danger/10",
};

export function DifficultyPill({ difficulty, className }: { difficulty: DsaDifficulty | null; className?: string }) {
  if (!difficulty) return null;
  return (
    <span className={cn("inline-flex h-6 items-center rounded-full border px-2.5 text-[11.5px] font-semibold", DIFF_STYLE[difficulty], className)}>
      {difficulty}
    </span>
  );
}

export function TierTag({ tier, className }: { tier: DsaTier | null; className?: string }) {
  if (!tier) return null;
  return (
    <span className={cn("font-mono text-[10.5px] font-semibold tracking-wider text-muted uppercase", className)} title={`${tier} tier on the A2Z sheet`}>
      {tier}
    </span>
  );
}

export const STATUS_LABEL: Record<DsaStatus, string> = {
  "not-started": "Not started",
  attempted: "Attempted",
  solved: "Solved",
  revisit: "Revisit",
};

/** A small icon for an item's status, with its name for screen readers. */
export function StatusIcon({ status, size = 22 }: { status: DsaStatus; size?: number }) {
  const label = STATUS_LABEL[status];
  const box = { width: size, height: size };
  if (status === "solved")
    return (
      <span role="img" aria-label={label} title={label} style={box} className="grid shrink-0 place-items-center rounded-full bg-success text-[#08130d]">
        <Icon name="check" size={size * 0.62} strokeWidth={3} />
      </span>
    );
  if (status === "revisit")
    return (
      <span role="img" aria-label={label} title={label} style={box} className="grid shrink-0 place-items-center rounded-full border-2 border-dsa text-dsa-2">
        <Icon name="reset" size={size * 0.5} strokeWidth={2.6} />
      </span>
    );
  if (status === "attempted")
    return (
      <span role="img" aria-label={label} title={label} style={box} className="relative shrink-0 overflow-hidden rounded-full border-2 border-accent">
        <span className="absolute inset-y-0 left-0 w-1/2 bg-accent" />
      </span>
    );
  return <span role="img" aria-label={label} title={label} style={box} className="shrink-0 rounded-full border-2 border-line-2" />;
}

/** "Mark for revision" star toggle. */
export function StarButton({ on, onToggle, title, className }: { on: boolean; onToggle: () => void; title: string; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      aria-pressed={on}
      aria-label={on ? `Remove ${title} from revision` : `Mark ${title} for revision`}
      title={on ? "Marked for revision" : "Mark for revision"}
      whileTap={reduce ? undefined : { scale: 0.8 }}
      transition={spring}
      className={cn(
        "grid size-9 shrink-0 place-items-center rounded-lg transition-colors hover:bg-surface-2",
        on ? "text-accent" : "text-muted hover:text-ink",
        className,
      )}
    >
      <motion.span key={on ? "on" : "off"} initial={reduce ? false : { scale: 0.4, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} transition={spring} className="inline-flex">
        <Icon name="star" size={17} fill={on ? "currentColor" : "none"} />
      </motion.span>
    </motion.button>
  );
}
