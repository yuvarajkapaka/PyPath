import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { cn } from "@/lib/cn";

interface ShapeDef {
  /** Text shown in a glass chip, or an orb when omitted. */
  text?: string;
  x: string;
  y: string;
  /** 0.2 (far, moves little) … 1.2 (near, moves a lot). */
  depth: number;
  rotate?: number;
  tone?: "primary" | "accent" | "plain";
  size?: number;
  /** Hide on small screens to keep the hero clean. */
  wideOnly?: boolean;
}

const SHAPES: ShapeDef[] = [
  { x: "6%", y: "10%", depth: 0.25, size: 220, tone: "primary" },
  { x: "78%", y: "58%", depth: 0.3, size: 260, tone: "accent" },
  { text: "def", x: "1.5%", y: "80%", depth: 0.9, rotate: -10, tone: "primary", wideOnly: true },
  { text: "{ }", x: "44%", y: "4%", depth: 0.6, rotate: 8, tone: "accent", wideOnly: true },
  { text: ">>>", x: "90%", y: "8%", depth: 1.1, rotate: 6, tone: "plain", wideOnly: true },
  { text: "[ ]", x: "50%", y: "86%", depth: 0.8, rotate: -6, tone: "plain", wideOnly: true },
  { text: "print()", x: "86%", y: "88%", depth: 1.2, rotate: -8, tone: "primary", wideOnly: true },
  { text: "#", x: "8%", y: "5%", depth: 0.45, rotate: 12, tone: "accent", wideOnly: true },
  { text: "for", x: "92%", y: "40%", depth: 0.7, rotate: 10, tone: "accent", wideOnly: true },
  { text: ":", x: "18%", y: "92%", depth: 1, rotate: 0, tone: "plain" },
];

/**
 * Floating code-ish shapes behind the hero. Each one drifts with scroll and the pointer
 * by its own depth, so they feel layered. Only transforms are animated.
 */
export function ParallaxShapes({ pointerX, pointerY }: { pointerX: MotionValue<number>; pointerY: MotionValue<number> }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {SHAPES.map((s, i) => (
        <Shape key={i} s={s} i={i} scrollY={scrollY} px={pointerX} py={pointerY} still={!!reduce} />
      ))}
    </div>
  );
}

function Shape({
  s,
  i,
  scrollY,
  px,
  py,
  still,
}: {
  s: ShapeDef;
  i: number;
  scrollY: MotionValue<number>;
  px: MotionValue<number>;
  py: MotionValue<number>;
  still: boolean;
}) {
  const x = useTransform(px, (v) => (still ? 0 : v * s.depth * 28));
  const y = useTransform([scrollY, py] as MotionValue<number>[], ([sy, p]: number[]) => (still ? 0 : -sy * s.depth * 0.35 + p * s.depth * 22));
  const orb = !s.text;
  return (
    <motion.div
      className={cn("absolute", s.wideOnly && "hidden md:block")}
      style={{ left: s.x, top: s.y, x, y }}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 16, delay: 0.25 + i * 0.06 }}
    >
      <motion.div
        animate={still ? undefined : { y: [0, -10, 0], rotate: [s.rotate ?? 0, (s.rotate ?? 0) + 4, s.rotate ?? 0] }}
        transition={{ duration: 6 + (i % 4), repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
        style={{ rotate: s.rotate ?? 0 }}
      >
        {orb ? (
          <div
            className="rounded-full opacity-60 blur-3xl"
            style={{
              width: s.size,
              height: s.size,
              background:
                s.tone === "accent"
                  ? "radial-gradient(circle, color-mix(in oklab, var(--accent) 35%, transparent), transparent 70%)"
                  : "radial-gradient(circle, color-mix(in oklab, var(--primary-2) 45%, transparent), transparent 70%)",
            }}
          />
        ) : (
          <div
            className={cn(
              "glass rounded-2xl px-3.5 py-2 font-mono font-bold",
              s.tone === "primary" && "text-primary-2",
              s.tone === "accent" && "text-accent-ink",
              s.tone === "plain" && "text-muted",
            )}
            style={{ fontSize: 14 + s.depth * 8, opacity: 0.45 + s.depth * 0.4 }}
          >
            {s.text}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

/** Pointer position over an element, as springy -1…1 values (0 when the pointer leaves). */
export function usePointerParallax() {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 60, damping: 18 });
  const y = useSpring(rawY, { stiffness: 60, damping: 18 });
  return {
    x,
    y,
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType !== "mouse") return;
      const r = e.currentTarget.getBoundingClientRect();
      rawX.set(((e.clientX - r.left) / r.width) * 2 - 1);
      rawY.set(((e.clientY - r.top) / r.height) * 2 - 1);
    },
    onPointerLeave: () => {
      rawX.set(0);
      rawY.set(0);
    },
  };
}
