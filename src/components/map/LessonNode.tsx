import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion, useAnimate, useInView, useReducedMotion } from "motion/react";
import type { LessonMeta } from "@/content/types";
import type { NodeState } from "@/lib/unlock";
import { Icon } from "@/components/ui/Icon";
import { easeOut, shake, softSpring, spring } from "@/lib/motion";
import { markOrigin } from "@/lib/flight";
import { XP } from "@/store/progressStore";
import { cn } from "@/lib/cn";

const MotionLink = motion.create(Link);

export function LessonNode({
  lesson,
  state,
  x,
  y,
  size,
  labelSide,
  labelWidth,
  justUnlocked,
  number,
  lockedHint,
  onUnlockPlayed,
  color,
  canPeek = true,
}: {
  lesson: LessonMeta;
  state: NodeState;
  x: number;
  y: number;
  size: number;
  labelSide: "left" | "right" | "below";
  labelWidth: number;
  justUnlocked: boolean;
  number: number;
  lockedHint: string;
  onUnlockPlayed?: (ids: string[]) => void;
  /** The level's colour: tints open nodes and the preview card. */
  color: string;
  /** Show the hover/focus preview card (off on narrow maps, where it would run off the screen). */
  canPeek?: boolean;
}) {
  const reduce = useReducedMotion();
  const [nudge, setNudge] = useState(0);
  const [peek, setPeek] = useState(false);
  const [scope, animate] = useAnimate<HTMLButtonElement>();
  const wrapRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapRef, { once: true, margin: "0px 0px -120px 0px" });
  const playUnlock = justUnlocked && inView;
  const [badgeScope, animateBadge] = useAnimate<HTMLDivElement>();
  // Unlock: the padlock pops and spins away, then the lesson's glyph springs in.
  useEffect(() => {
    if (!playUnlock || !badgeScope.current) return;
    const lock = badgeScope.current.querySelector("[data-lock]");
    const glyph = badgeScope.current.querySelector("[data-glyph]");
    if (lock)
      void animateBadge(lock, { scale: [1, 1.25, 0.4], opacity: [1, 1, 0], rotate: [0, -12, 20] }, { duration: 0.4, delay: 0.3, ease: "easeIn" });
    if (glyph) void animateBadge(glyph, { scale: [0.7, 1.25, 1], opacity: [0.35, 1, 1] }, { duration: 0.55, delay: 0.6, ease: "easeOut" });
    const t = setTimeout(() => onUnlockPlayed?.([lesson.id]), 1500);
    return () => clearTimeout(t);
  }, [playUnlock, lesson.id, onUnlockPlayed, animateBadge, badgeScope]);
  const locked = state === "locked";
  const project = lesson.kind === "project";

  const badgeClass = cn(
    "relative grid h-full w-full place-items-center border-2 font-mono font-bold transition-colors duration-300",
    state === "completed" && "border-success/70 text-ink",
    state !== "completed" && "text-ink",
    locked && "border-line-2",
  );
  // Open nodes wear the level's colour; locked ones keep a faint hint of it.
  const borderColor =
    state === "completed"
      ? undefined
      : state === "current"
        ? project
          ? "var(--accent)"
          : color
        : state === "unlocked"
          ? `color-mix(in oklab, ${color} 60%, transparent)`
          : `color-mix(in oklab, ${color} 22%, var(--line-2))`;
  // Solid fills (tint mixed into the card colour) so the road never shows through the badge.
  const tint =
    state === "completed"
      ? "var(--success) 22%"
      : state === "current"
        ? project
          ? "var(--accent) 28%"
          : `${color} 38%`
        : state === "unlocked"
          ? `${color} 20%`
          : null;
  const fill = tint ? `color-mix(in oklab, ${tint}, var(--elev))` : "var(--elev)";
  const glow =
    state === "current"
      ? `0 0 0 6px color-mix(in oklab, ${project ? "var(--accent)" : color} 18%, transparent), 0 14px 40px -10px ${project ? "var(--accent)" : color}`
      : state === "completed"
        ? "0 10px 30px -14px var(--success)"
        : "none";

  const badge = (
    <motion.div
      ref={badgeScope}
      className={badgeClass}
      style={{ borderRadius: project ? size * 0.3 : size / 2, boxShadow: glow, backgroundColor: fill, borderColor }}
    >
      {/* Locked nodes still show what's inside, dimmed, so the map reads as a list of real topics. */}
      <span
        data-glyph
        style={locked || justUnlocked ? { opacity: 0.35 } : undefined}
        className={cn("px-1 text-center leading-none", lesson.glyph.length > 5 ? "text-[11px]" : "text-sm", project && "text-2xl text-accent-ink")}
      >
        {lesson.glyph}
      </span>
      {(locked || justUnlocked) && (
        <span
          data-lock
          className="absolute -right-1 -bottom-1 grid size-6 place-items-center rounded-full border-2 border-bg bg-elev text-muted"
        >
          <Icon name="lock" size={12} strokeWidth={2.5} />
        </span>
      )}
      {state === "completed" && (
        <span className="absolute -right-1 -bottom-1 grid size-6 place-items-center rounded-full border-2 border-bg bg-success text-[#06281a]">
          <Icon name="check" size={13} strokeWidth={3.5} />
        </span>
      )}
    </motion.div>
  );

  const label = (
    <div
      className={cn(
        "pointer-events-none absolute",
        labelSide === "below" && "top-full left-1/2 mt-2 -translate-x-1/2 text-center",
        labelSide === "right" && "top-1/2 left-full ml-4 -translate-y-1/2 text-left",
        labelSide === "left" && "top-1/2 right-full mr-4 -translate-y-1/2 text-right",
      )}
      style={{ width: labelWidth }}
    >
      <div className={cn("inline-block rounded-xl px-2.5 py-1.5", labelSide !== "below" && "glass-strong")}>
        <p className="text-[11px] font-semibold tracking-wider text-muted uppercase">
          {project ? "Mini project" : `Lesson ${number}`}
          {state === "completed" && <span className="text-success"> · done</span>}
        </p>
        <p className={cn("font-display text-sm leading-snug font-semibold", locked ? "text-muted" : "text-ink")}>
          {lesson.title}
        </p>
      </div>
    </div>
  );

  return (
    <motion.div
      ref={wrapRef}
      className="absolute"
      onPointerEnter={(e) => e.pointerType === "mouse" && setPeek(true)}
      onPointerLeave={() => setPeek(false)}
      onFocus={() => setPeek(true)}
      onBlur={() => setPeek(false)}
      style={{ left: x - size / 2, top: y - size / 2, width: size, height: size, zIndex: peek && canPeek ? 10 : state === "current" ? 3 : 2 }}
      initial={{ opacity: 0, scale: 0.6 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={spring}
    >
      {/* Two ripples when the current node first comes into view, then it rests: a cue, not a nag. */}
      {state === "current" && !reduce && (
        <>
          {[0, 1].map((i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                borderRadius: project ? size * 0.3 : size / 2,
                border: `2px solid ${project ? "var(--accent)" : "var(--primary-2)"}`,
              }}
              initial={{ scale: 1, opacity: 0 }}
              whileInView={{ scale: [1, 1.55], opacity: [0.55, 0] }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: easeOut, delay: 0.35 + i * 0.5 }}
            />
          ))}
          <motion.span
            aria-hidden="true"
            className="absolute -top-9 left-1/2 -translate-x-1/2 rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold tracking-wide whitespace-nowrap text-[#1a1400] shadow-lg"
            initial={{ opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...softSpring, delay: 0.25 }}
          >
            {number === 1 && !project ? "START" : "NEXT"}
          </motion.span>
        </>
      )}

      {locked ? (
        <motion.button
          ref={scope}
          type="button"
          aria-label={`${lesson.title} (locked). ${lockedHint}`}
          aria-describedby={peek && canPeek ? `peek-${lesson.id}` : undefined}
          onClick={() => {
            setNudge((n) => n + 1);
            if (!reduce && scope.current) void animate(scope.current, { x: shake.x }, { duration: 0.38, ease: "easeOut" });
          }}
          className="block h-full w-full cursor-not-allowed rounded-full"
        >
          {badge}
        </motion.button>
      ) : (
        <MotionLink
          to={`/lesson/${lesson.id}`}
          onClick={() => markOrigin(`lesson-${lesson.id}`, badgeScope.current)}
          aria-label={`${lesson.title}${state === "completed" ? " (completed)" : state === "current" ? " (up next)" : ""}`}
          aria-describedby={peek && canPeek ? `peek-${lesson.id}` : undefined}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          transition={spring}
          className="block h-full w-full rounded-full"
        >
          {badge}
        </MotionLink>
      )}

      {label}

      <AnimatePresence>
        {peek && canPeek && nudge === 0 && (
          <motion.div
            key="peek"
            role="tooltip"
            id={`peek-${lesson.id}`}
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98, transition: { duration: 0.12 } }}
            transition={softSpring}
            className="pointer-events-none absolute top-full left-1/2 z-20 mt-3 w-60 -translate-x-1/2 rounded-2xl border bg-elev p-3.5 text-left shadow-2xl"
            style={{ borderColor: `color-mix(in oklab, ${color} 40%, var(--line))` }}
          >
            <p className="text-[11px] font-semibold tracking-wider uppercase" style={{ color }}>
              {project ? "Mini project" : `Lesson ${number}`} · {lesson.topic}
            </p>
            <p className="mt-0.5 font-display text-sm font-semibold text-ink">{lesson.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-ink-2">{lesson.summary}</p>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted">
              <span className="inline-flex items-center gap-1">
                <Icon name="clock" size={12} /> {lesson.minutes} min
              </span>
              <span className="inline-flex items-center gap-1">
                <Icon name="target" size={12} /> {lesson.exerciseIds.length} exercises
              </span>
              <span className="font-mono font-semibold text-accent-ink">+{XP.lessonComplete} XP</span>
            </div>
            <p
              className={cn(
                "mt-2.5 border-t border-line pt-2 text-xs font-medium",
                state === "completed" ? "text-success" : locked ? "text-muted" : "text-primary-2",
              )}
            >
              {state === "completed"
                ? "Done. Open it again any time."
                : locked
                  ? lockedHint
                  : state === "current"
                    ? "Up next: click to start"
                    : "Open: click to start"}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {nudge > 0 && locked && (
          <motion.p
            key={nudge}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            onAnimationComplete={() => setTimeout(() => setNudge(0), 1800)}
            className="absolute top-full left-1/2 z-10 mt-14 w-48 -translate-x-1/2 rounded-lg bg-elev px-3 py-2 text-center text-xs text-ink-2 shadow-xl ring-1 ring-line"
            role="status"
          >
            {lockedHint}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
