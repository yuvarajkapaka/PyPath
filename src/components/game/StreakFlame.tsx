import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

/**
 * A flame that turns grey when the streak isn't alive. A live flame flickers twice when it
 * appears and again on hover, then holds still: it sits in the nav bar on every page, so a
 * forever-loop would tug at the corner of the eye. Only scale/rotate are animated.
 */
const FLICKER = { scaleY: [1, 1.08, 0.97, 1.05, 1], rotate: [0, -3, 2, -1, 0] };

export function StreakFlame({ active, size = 24, className }: { active: boolean; size?: number; className?: string }) {
  const reduce = useReducedMotion();
  const gid = `flame-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const flicker = active && !reduce;
  return (
    <motion.span
      aria-hidden="true"
      className={cn("relative inline-grid place-items-center", className)}
      style={{ width: size, height: size, transformOrigin: "50% 90%" }}
      animate={flicker ? { scaleY: FLICKER.scaleY, rotate: FLICKER.rotate } : { scaleY: 1, rotate: 0 }}
      whileHover={flicker ? { scaleY: FLICKER.scaleY, rotate: FLICKER.rotate, transition: { duration: 0.9, ease: "easeInOut" } } : undefined}
      transition={flicker ? { duration: 1.2, repeat: 1, ease: "easeInOut" } : { duration: 0.2 }}
    >
      <svg width={size} height={size} viewBox="0 0 24 24" className="overflow-visible">
        <defs>
          <linearGradient id={gid} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#ff6b3d" />
            <stop offset="0.6" stopColor="#ff9f43" />
            <stop offset="1" stopColor="#ffd43b" />
          </linearGradient>
        </defs>
        <path
          d="M12 22c4.4 0 7.5-3.1 7.5-7.3 0-4.3-3.1-6.4-4.2-9.7-1.1 2.2-2.2 3.2-3.7 3.7C12 6.5 11 3.6 8.9 1.5c0 4.3-4.4 6.4-4.4 13.2C4.5 18.9 7.6 22 12 22Z"
          fill={active ? `url(#${gid})` : "currentColor"}
          className={active ? undefined : "text-line-2"}
        />
        <path
          d="M12 22c-2.1 0-3.3-1.6-3.3-3.6 0-2.2 1.8-3.4 2.6-5.4 1.6 1.5 4 3 4 5.6 0 2-1.2 3.4-3.3 3.4Z"
          fill={active ? "#fff3c4" : "currentColor"}
          className={active ? undefined : "text-muted/40"}
          opacity={active ? 0.9 : 0.5}
        />
      </svg>
    </motion.span>
  );
}
