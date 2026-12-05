import { useEffect, useId, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

/**
 * A progress ring that springs to its value. Children sit in the middle.
 * The arc is drawn with pathLength (no layout-affecting properties).
 */
export function XpRing({
  progress,
  size = 120,
  stroke = 10,
  children,
  className,
  trackClassName = "stroke-line-2",
  from = "var(--primary-2)",
  to = "var(--accent)",
  label,
}: {
  progress: number;
  size?: number;
  stroke?: number;
  children?: ReactNode;
  className?: string;
  trackClassName?: string;
  from?: string;
  to?: string;
  /** Accessible description, e.g. "Level 3, 40% to level 4". */
  label?: string;
}) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const reduce = useReducedMotion();
  const clamped = Math.max(0, Math.min(1, progress));
  const mv = useMotionValue(reduce ? clamped : 0);
  const sp = useSpring(mv, { stiffness: 90, damping: 20, mass: 0.9, restDelta: 0.001 });
  useEffect(() => {
    mv.set(clamped);
  }, [mv, clamped]);
  const r = (size - stroke) / 2;

  return (
    <div
      className={className}
      style={{ width: size, height: size, position: "relative" }}
      role={label ? "img" : undefined}
      aria-label={label}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden="true">
        <defs>
          <linearGradient id={`xp-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={from} />
            <stop offset="1" stopColor={to} />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className={trackClassName} opacity={0.6} />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={`url(#xp-${id})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          style={{ pathLength: reduce ? mv : sp, opacity: clamped > 0 ? 1 : 0 }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">{children}</div>
    </div>
  );
}
