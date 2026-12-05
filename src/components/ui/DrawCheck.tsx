import { motion } from "motion/react";

/** A circle + checkmark that draw themselves. */
export function DrawCheck({ size = 40, className, delay = 0 }: { size?: number; className?: string; delay?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true">
      <motion.circle
        cx="20"
        cy="20"
        r="17"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0.3, rotate: -90 }}
        animate={{ pathLength: 1, opacity: 1, rotate: -90 }}
        transition={{ duration: 0.4, ease: "easeOut", delay }}
        style={{ transformOrigin: "50% 50%" }}
      />
      <motion.path
        d="M12.5 20.5 18 26 28 14.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.3, ease: "easeOut", delay: delay + 0.3 }}
      />
    </svg>
  );
}
