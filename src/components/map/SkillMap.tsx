import { useEffect, useMemo, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring } from "motion/react";
import { LEVELS, LESSONS, lessonsInLevel, preloadLessons } from "@/content";
import type { LevelInfo } from "@/content/types";
import { LessonNode } from "./LessonNode";
import { Icon } from "@/components/ui/Icon";
import { useElementWidth } from "@/hooks/useElementWidth";
import { useProgress } from "@/store/progressStore";
import { currentLessonId, nodeState, unlockRequirement } from "@/lib/unlock";
import { smoothPath, type Pt } from "@/lib/spline";
import { softSpring } from "@/lib/motion";
import { cn } from "@/lib/cn";

/** Horizontal offsets (−1..1) that make the road wind left and right. */
const WIGGLE = [0, 0.7, 1, 0.7, 0, -0.7, -1, -0.7];

export function SkillMap() {
  const completed = useProgress((s) => s.completed);
  const seen = useProgress((s) => s.seenUnlocks);
  const markSeen = useProgress((s) => s.markUnlocksSeen);
  // Someone looking at the map is about to open a lesson: fetch the content now so the morph is instant.
  useEffect(() => preloadLessons(), []);

  // The newly unlocked "current" node plays its unlock animation once (when scrolled into view).
  // Any other unlocks the user hasn't seen on the map are marked as seen quietly.
  const [fresh] = useState(() => {
    const current = currentLessonId(completed);
    return new Set(LESSONS[0].id !== current && !seen.includes(current) ? [current] : []);
  });
  useEffect(() => {
    const quiet = LESSONS.filter((l) => nodeState(l.id, completed) !== "locked" && !fresh.has(l.id)).map((l) => l.id);
    markSeen(quiet);
  }, [completed, fresh, markSeen]);

  return (
    <div className="space-y-6">
      {LEVELS.map((level) => (
        <LevelSection key={level.id} level={level} completed={completed} fresh={fresh} />
      ))}
      <div className="flex flex-col items-center gap-2 pt-4 pb-8 text-center text-muted">
        <Icon name="trophy" size={28} className="text-accent-ink" />
        <p className="font-display font-semibold text-ink">The finish line</p>
        <p className="text-sm">Complete every stop to become a true Pythonista.</p>
      </div>
    </div>
  );
}

function LevelSection({
  level,
  completed,
  fresh,
}: {
  level: LevelInfo;
  completed: Record<string, number>;
  fresh: Set<string>;
}) {
  const markSeen = useProgress((s) => s.markUnlocksSeen);
  const lessons = lessonsInLevel(level.id);
  const [ref, width] = useElementWidth<HTMLDivElement>();
  const reduce = useReducedMotion();
  const narrow = width < 560;
  const ROW = narrow ? 132 : 136;
  const TOP = 70;
  const BOTTOM = 70;
  const amp = narrow ? width * 0.25 : Math.min(width * 0.27, 210);
  const height = TOP + Math.max(0, lessons.length - 1) * ROW + BOTTOM;

  const nodes = useMemo(
    () =>
      lessons.map((l, i) => {
        const size = l.kind === "project" ? 84 : 68;
        // Narrow screens zig-zag so each label gets the empty half of the row.
        const off = narrow ? (i % 2 === 0 ? -1 : 1) : WIGGLE[i % WIGGLE.length];
        const x = width / 2 + off * amp;
        const y = TOP + i * ROW;
        const side: "left" | "right" = off > 0.1 ? "left" : "right";
        const labelWidth = narrow ? Math.max(110, Math.min(200, width * 0.75 - size / 2 - 22)) : 200;
        return { lesson: l, x, y, side, size, labelWidth };
      }),
    [lessons, width, amp, ROW, narrow],
  );

  const d = useMemo(() => {
    if (!width) return "";
    const pts: Pt[] = [{ x: width / 2, y: 0 }, ...nodes.map((n) => ({ x: n.x, y: n.y })), { x: width / 2, y: height }];
    return smoothPath(pts);
  }, [nodes, width, height]);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const drawnSpring = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const full = useMotionValue(1);
  const drawn = reduce ? full : drawnSpring;

  const done = lessons.filter((l) => completed[l.id]).length;
  const pct = lessons.length ? Math.round((done / lessons.length) * 100) : 0;
  const levelLocked = lessons.length > 0 && nodeState(lessons[0].id, completed) === "locked";

  return (
    <section aria-labelledby={`level-${level.id}`}>
      <LevelBanner level={level} done={done} total={lessons.length} pct={pct} locked={levelLocked} />
      <div ref={ref} className="relative w-full" style={{ height: lessons.length ? height : 0 }}>
        {width > 0 && lessons.length > 0 && (
          <>
            <svg width={width} height={height} className="absolute inset-0 overflow-visible" aria-hidden="true">
              <defs>
                <linearGradient id={`road-${level.id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor={level.color} />
                  <stop offset="1" stopColor="var(--accent)" />
                </linearGradient>
              </defs>
              {/* the road */}
              <path d={d} fill="none" stroke="var(--line)" strokeWidth={narrow ? 18 : 22} strokeLinecap="round" />
              <path d={d} fill="none" stroke="var(--muted)" strokeOpacity={0.35} strokeWidth={2} strokeDasharray="2 12" strokeLinecap="round" />
              {/* the bright line that draws itself as you scroll */}
              <motion.path
                d={d}
                fill="none"
                stroke={`url(#road-${level.id})`}
                strokeWidth={4}
                strokeLinecap="round"
                style={{ pathLength: drawn, filter: `drop-shadow(0 0 6px ${level.color})` }}
              />
            </svg>
            {nodes.map((n, i) => {
              const state = nodeState(n.lesson.id, completed);
              return (
                <LessonNode
                  key={n.lesson.id}
                  lesson={n.lesson}
                  state={state}
                  x={n.x}
                  y={n.y}
                  size={n.size}
                  labelSide={n.side}
                  labelWidth={n.labelWidth}
                  justUnlocked={fresh.has(n.lesson.id) && state !== "locked" && !reduce}
                  onUnlockPlayed={markSeen}
                  number={i + 1}
                  lockedHint={`${unlockRequirement(n.lesson.id).replace(/\*\*/g, '"')} first.`}
                />
              );
            })}
          </>
        )}
      </div>
      {lessons.length === 0 && (
        <p className="glass rounded-2xl p-6 text-center text-muted">Lessons for this level are coming soon.</p>
      )}
    </section>
  );
}

function LevelBanner({
  level,
  done,
  total,
  pct,
  locked,
}: {
  level: LevelInfo;
  done: number;
  total: number;
  pct: number;
  locked: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={softSpring}
      className={cn("glass relative overflow-hidden rounded-[var(--radius-card)] p-5 sm:p-6", locked && "opacity-80")}
    >
      <div
        className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full blur-3xl"
        style={{ background: level.color, opacity: 0.16 }}
      />
      <div className="relative flex flex-wrap items-center gap-4">
        <div
          className="grid size-12 shrink-0 place-items-center rounded-2xl font-display text-xl font-bold text-[#0b1220]"
          style={{ background: level.color }}
        >
          {level.id}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase" style={{ color: level.color }}>
            Level {level.id}
            {level.id === 4 && " · Bridge to DSA"}
          </p>
          <h2 id={`level-${level.id}`} className="text-2xl font-semibold">
            {level.name}
          </h2>
          <p className="text-sm text-muted">{level.tagline}</p>
        </div>
        <div className="w-full sm:w-44">
          <div className="mb-1.5 flex justify-between text-xs text-muted">
            <span className="inline-flex items-center gap-1">
              {locked && <Icon name="lock" size={12} />}
              {done}/{total} done
            </span>
            <span className="font-mono">{pct}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-surface-2">
            <motion.div
              className="h-full origin-left rounded-full"
              style={{ background: level.color }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: Math.max(pct / 100, 0.001) }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 70, damping: 20, delay: 0.2 }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
