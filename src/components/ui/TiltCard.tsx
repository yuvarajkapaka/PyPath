import { useRef, type ReactNode, type PointerEvent, type CSSProperties } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { cn } from "@/lib/cn";

/**
 * Glass card with a subtle 3D tilt that follows the pointer, and a soft light under the pointer
 * (the `.spotlight` class, tinted by `spot`). Only transforms are animated. Tilt is skipped for
 * touch and reduced motion; the light still follows a mouse with reduced motion, as it doesn't move anything.
 */
export function TiltCard({
  children,
  className,
  max = 6,
  glow = true,
  spot,
  style,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  glow?: boolean;
  /** CSS colour for the pointer light and rim. Defaults to the primary blue. */
  spot?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 300, damping: 30 });
  const sy = useSpring(py, { stiffness: 300, damping: 30 });
  const rotateY = useTransform(sx, [0, 1], [-max, max]);
  const rotateX = useTransform(sy, [0, 1], [max, -max]);

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
    if (reduce) return;
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  }
  function onLeave() {
    px.set(0.5);
    py.set(0.5);
  }

  const spotStyle = spot ? ({ "--spot": spot } as CSSProperties) : undefined;
  return (
    <div style={{ perspective: 900 }} className="h-full">
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ ...spotStyle, ...style, ...(reduce ? null : { rotateX, rotateY, transformStyle: "preserve-3d" }) }}
        className={cn("glass spotlight h-full rounded-[var(--radius-card)]", glow && "glow-hover", className)}
      >
        {children}
      </motion.div>
    </div>
  );
}
