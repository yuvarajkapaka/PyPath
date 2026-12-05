import { motion, useReducedMotion } from "motion/react";
import type { Badge } from "@/content/badges";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

/**
 * A round medal for a badge. Earned medals are coloured with a soft shine;
 * locked ones are grey with a lock. `reveal` plays the unlock flip once.
 */
export function BadgeMedal({
  badge,
  earned,
  size = 72,
  reveal = false,
  onRevealed,
  className,
}: {
  badge: Badge;
  earned: boolean;
  size?: number;
  reveal?: boolean;
  onRevealed?: () => void;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const play = reveal && earned && !reduce;
  const c = badge.color;
  return (
    <div className={cn("relative", className)} style={{ width: size, height: size, perspective: 600 }} aria-hidden="true">
      {/* soft halo behind earned medals */}
      {earned && (
        <motion.span
          className="absolute inset-0 rounded-full"
          style={{ background: `radial-gradient(circle, color-mix(in oklab, ${c} 45%, transparent), transparent 70%)` }}
          initial={play ? { scale: 0.4, opacity: 0 } : false}
          animate={{ scale: 1.35, opacity: 0.55 }}
          transition={{ duration: 0.4, delay: play ? 0.3 : 0, ease: "easeOut" }}
        />
      )}
      <motion.div
        className="relative grid h-full w-full place-items-center overflow-hidden rounded-full border-2"
        style={{
          borderColor: earned ? c : "var(--line-2)",
          background: earned
            ? `radial-gradient(circle at 32% 28%, color-mix(in oklab, ${c} 55%, white), ${c} 48%, color-mix(in oklab, ${c} 55%, #0b1220) 100%)`
            : "var(--elev)",
          boxShadow: earned
            ? `inset 0 2px 0 rgb(255 255 255 / 0.35), inset 0 -4px 10px rgb(0 0 0 / 0.25), 0 10px 24px -12px ${c}`
            : "inset 0 1px 0 rgb(255 255 255 / 0.04)",
        }}
        initial={play ? { rotateY: 180, scale: 0.5, opacity: 0 } : false}
        animate={{ rotateY: 0, scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 160, damping: 14, mass: 0.9 }}
        onAnimationComplete={() => play && onRevealed?.()}
      >
        {/* inner ring */}
        <span
          className="absolute inset-[5px] rounded-full border"
          style={{ borderColor: earned ? "rgb(255 255 255 / 0.35)" : "var(--line)" }}
        />
        <Icon
          name={earned ? badge.icon : "lock"}
          size={size * 0.38}
          strokeWidth={2.2}
          className={earned ? "text-[#0b1220] drop-shadow-[0_1px_0_rgb(255_255_255/0.4)]" : "text-muted"}
        />
        {/* shine sweep on reveal */}
        {play && (
          <motion.span
            className="absolute inset-y-0 w-1/3 -skew-x-12 bg-white/50 blur-[2px]"
            initial={{ x: -size }}
            animate={{ x: size * 1.4 }}
            transition={{ duration: 0.4, delay: 0.5, ease: "easeInOut" }}
          />
        )}
      </motion.div>
    </div>
  );
}
