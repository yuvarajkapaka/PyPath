/**
 * The two buddies of the "Picture it" scenes. Mithu, a parrot with round glasses, flies to whatever is
 * being talked about, points a stick at it and circles it. Bindu, a small curious snake, sits by the
 * speech bubble and asks the questions.
 */
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";
import { easeOut } from "@/lib/motion";

export type Mood = "calm" | "happy" | "oops";

/** Mithu's size on the stage, and how far in front of what's explained he lands. */
const SIZE = 66;
const REACH = 40;
/** The wing's joint, as a fraction of the drawing. */
const JOINT = { x: 0.45, y: 0.56 };

export interface Perch {
  /** Top left corner of the bird, inside the stage. */
  x: number;
  y: number;
  faceLeft: boolean;
  /** Wing angle in degrees: 0 = straight ahead, 90 = straight down. */
  angle: number;
  /** The thing being pointed at, or null when resting. */
  box: { x: number; y: number; w: number; h: number } | null;
}

/**
 * Works out where Mithu stands: on the top edge of the panel that holds `at`, a little to the side of it.
 * `step` is the frame on show: after it changes, panels slide about, so it waits and then checks again.
 */
export function usePerch(stage: RefObject<HTMLElement | null>, at: string | null, pointing: boolean, step: number): Perch | null {
  const [perch, setPerch] = useState<Perch | null>(null);
  const now = useRef<{ perch: Perch; panel: Element } | null>(null);
  const lastStep = useRef(step);

  const measure = useCallback(() => {
    const root = stage.current;
    if (!root || !at) return;
    // While one picture replaces another both can be there: the newest is last.
    const el = [...root.querySelectorAll(`[data-at="${CSS.escape(at)}"]`)].at(-1) ?? null;
    const panel = el?.closest<HTMLElement>("[data-panel]") ?? root.querySelector<HTMLElement>("[data-panel]");
    if (!panel) return;
    const o = root.getBoundingClientRect();
    const dx = root.scrollLeft - o.left;
    const dy = root.scrollTop - o.top;
    const pr = panel.getBoundingClientRect();
    if (el && pointing) {
      // Wide code or long rows scroll inside their panel: bring the thing into view first.
      const r = el.getBoundingClientRect();
      if (r.left < pr.left + 4 || (r.right > pr.right && r.left > pr.left + 40)) panel.scrollLeft += r.left - pr.left - 40;
    }
    const r = (el ?? panel).getBoundingClientRect();
    const left = Math.max(r.left, pr.left + 3);
    const right = Math.min(r.right, pr.right - 3);
    const box = { x: left + dx, y: r.top + dy, w: Math.max(0, right - left), h: r.height };
    const cx = box.x + box.w / 2;
    const lo = Math.max(2, pr.left + dx - 8);
    const hi = Math.max(lo, pr.right + dx - SIZE + 8);

    const before = now.current?.panel === panel ? now.current.perch : null;
    const gap = before ? Math.abs(cx - (before.x + SIZE / 2)) : Infinity;
    // Close enough to point from here? Then stay put, and only move the wing.
    let x = before && gap > 14 && gap < 92 ? before.x : cx - REACH - SIZE / 2;
    if (x < lo) x = cx + REACH - SIZE / 2 <= hi ? Math.max(lo, cx + REACH - SIZE / 2) : lo;
    x = Math.round(Math.min(hi, Math.max(lo, x)));
    const y = Math.round(pr.top + dy - SIZE + 3);
    const faceLeft = cx < x + SIZE / 2;

    // Aim at the near edge of the thing, from the wing's joint.
    const jx = faceLeft ? x + SIZE * (1 - JOINT.x) : x + SIZE * JOINT.x;
    const jy = y + SIZE * JOINT.y;
    const tx = Math.min(box.x + box.w, Math.max(box.x, jx));
    const ahead = Math.max(6, Math.abs((tx === jx ? cx : tx) - jx));
    // Never straight down: the stick would disappear behind his own feet.
    const angle = Math.round(Math.min(56, Math.max(12, (Math.atan2(box.y - jy, ahead) * 180) / Math.PI)));

    const next: Perch = { x, y, faceLeft, angle, box: pointing && el && box.w > 2 ? box : null };
    now.current = { perch: next, panel };
    setPerch((p) => (p && JSON.stringify(p) === JSON.stringify(next) ? p : next));
  }, [stage, at, pointing]);

  useLayoutEffect(() => {
    const moved = lastStep.current !== step;
    lastStep.current = step;
    if (!moved) measure();
    const timers = [220, 480, 900].map((ms) => setTimeout(measure, ms));
    return () => timers.forEach(clearTimeout);
  }, [measure, step]);

  useEffect(() => {
    const root = stage.current;
    if (!root) return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(root);
    return () => ro.disconnect();
  }, [stage, measure]);

  return perch;
}

/** A loop drawn by hand around something, the way a teacher circles it on the board. */
function loop({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const p = 5;
  const l = x - p;
  const t = y - p;
  const r = x + w + p;
  const b = y + h + p;
  const k = Math.min(14, (b - t) / 2);
  const W = r - l;
  const m = (t + b) / 2;
  return [
    `M${l + W * 0.2} ${t + 1}`,
    `Q${l + W * 0.6} ${t - 2} ${r - k} ${t + 0.5}`,
    `Q${r + 1.5} ${t} ${r} ${m}`,
    `Q${r + 1} ${b + 1} ${r - k} ${b}`,
    `Q${l + W * 0.4} ${b + 2.5} ${l + k} ${b - 0.5}`,
    `Q${l - 2} ${b} ${l} ${m}`,
    `Q${l - 1} ${t - 1} ${l + k + W * 0.08} ${t - 1.5}`,
    `Q${l + W * 0.3} ${t - 3} ${l + Math.max(k + W * 0.1, W * 0.36)} ${t - 2}`,
  ].join("");
}

/** Mithu on the stage, with the circle around what he's pointing at. Lies over the panels and ignores the mouse. */
export function MithuOnStage({ perch, at, step, talking, beat, mood }: { perch: Perch | null; at: string | null; step: number; talking: boolean; beat: number; mood: Mood }) {
  const reduce = !!useReducedMotion();
  const last = useRef<{ x: number; y: number } | null>(null);
  const hops = useRef(0);
  if (!perch) return null;
  // Count a flight when he has to go further than a step.
  if (last.current && Math.hypot(perch.x - last.current.x, perch.y - last.current.y) > 30) hops.current++;
  last.current = { x: perch.x, y: perch.y };
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
      {perch.box && (
        <svg className="absolute inset-0 size-full">
          <motion.path
            key={`${step}|${at}`}
            d={loop(perch.box)}
            fill="none"
            stroke="var(--buddy-ring)"
            strokeWidth={2.5}
            strokeLinecap="round"
            initial={reduce ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ pathLength: { duration: 0.42, ease: easeOut, delay: 0.06 }, opacity: { duration: 0.05, delay: 0.06 } }}
          />
        </svg>
      )}
      <motion.div
        className="absolute top-0 left-0"
        style={{ width: SIZE, height: SIZE }}
        initial={reduce ? false : { x: perch.x - 40, y: perch.y - 46, opacity: 0 }}
        animate={{ x: perch.x, y: perch.y, opacity: 1 }}
        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 210, damping: 24 }}
      >
        {/* The little arc of a hop, and a jump for joy. */}
        <div key={`${hops.current}|${mood === "happy"}`} className={mood === "happy" ? "buddy-cheer" : hops.current ? "buddy-hop" : undefined}>
          <MithuArt size={SIZE} flip={perch.faceLeft} angle={perch.box ? perch.angle : null} talking={talking} beat={beat} mood={mood} flight={hops.current} />
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Mithu. `angle` points the stick (null = wing folded), `beat` changes with every word to move the beak,
 * and `flight` changes with every flight to flap the wings.
 */
export function MithuArt({ size, flip, angle = null, talking, beat, mood = "calm", flight = 0 }: { size: number; flip?: boolean; angle?: number | null; talking: boolean; beat: number; mood?: Mood; flight?: number }) {
  // The pupils follow the stick; without one he looks at you.
  const look = angle === null ? { x: 0.4, y: 0 } : { x: 2 * Math.cos((angle * Math.PI) / 180), y: 2 * Math.sin((angle * Math.PI) / 180) };
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className="block overflow-visible" style={{ transform: flip ? "scaleX(-1)" : undefined }}>
      {/* tail */}
      <path d="M21 44C15 50 9 55 3 63c6-1 10-4 13-8-1 4-1 6-2 9 6-4 10-9 13-15Z" fill="#2c7f86" />
      <path d="M22 46C17 52 12 57 8 61" fill="none" stroke="#f2c14e" strokeWidth="1.4" strokeLinecap="round" />
      {/* feet */}
      <path d="M26 56v5m-3 1h6M33 56v5m-3 1h6" fill="none" stroke="#e08a4f" strokeWidth="2.2" strokeLinecap="round" />
      {/* far wing: only seen when he flaps */}
      {flight > 0 && <path key={`f${flight}`} className="buddy-flap" d="M27 36C17 32 10 24 7 13c10 2 19 8 24 19Z" fill="#34805a" />}
      {/* body */}
      <path d="M20 40c0-10 5-16 13-16 8 0 12 7 12 15 0 11-6 18-14 18-7 0-11-7-11-17Z" fill="#4fae74" />
      <path d="M31 40c0-6 3-10 7-11 4 2 6 6 6 11 0 8-4 14-10 16-2-4-3-10-3-16Z" fill="#9bd39a" />
      {/* head */}
      <g className={mood === "oops" ? "buddy-tilt" : undefined} style={{ transformOrigin: "34px 26px" }}>
        <path d="M30 6c1-3 4-5 6-4-1 2 0 3 1 4Z" fill="#4fae74" />
        <circle cx="35" cy="17" r="12.5" fill="#5cbb80" />
        <path d="M24 24.5c5 5.5 15 6.5 21 1.5" fill="none" stroke="#e07a8a" strokeWidth="2.6" strokeLinecap="round" />
        {/* beak: the lower half drops open with every word */}
        <path key={talking ? `b${beat}` : "shut"} className={talking ? "buddy-beak" : undefined} style={{ transformOrigin: "46px 20px" }} d="M44.5 20.5c3 .5 5 .2 7-.6-.6 3.2-3.6 4.8-7 3.6Z" fill="#a83f38" />
        <path d="M44 12c6-1.5 11.5 2 10.5 10.5-1.5-2.2-3.2-2.7-5.5-2.6-2.2 0-4 .6-5.5.6Z" fill="#e2594c" />
        {/* eye and glasses */}
        <circle cx="38" cy="15" r="5.6" fill="#fffdf7" />
        {mood === "happy" ? (
          <path d="M34.8 16c1.2-2.8 5.2-2.8 6.4 0" fill="none" stroke="#2a2420" strokeWidth="2" strokeLinecap="round" />
        ) : (
          <g style={{ transform: `translate(${look.x}px, ${look.y}px)`, transition: "transform .2s" }}>
            <circle cx="38" cy="15" r="2.7" fill="#2a2420" />
            <circle cx="39" cy="14" r=".9" fill="#fff" />
          </g>
        )}
        <circle cx="38" cy="15" r="6.3" fill="none" stroke="#6b4a1f" strokeWidth="1.7" />
        <path d="M31.7 14.5 25 13" stroke="#6b4a1f" strokeWidth="1.7" strokeLinecap="round" />
      </g>
      {/* near wing with the pointing stick */}
      <g style={{ transformOrigin: `${JOINT.x * 64}px ${JOINT.y * 64}px`, transform: `rotate(${angle ?? 108}deg)`, transition: "transform .28s cubic-bezier(.22,1,.36,1)" }}>
        <g style={{ opacity: angle === null ? 0 : 1, transition: "opacity .15s" }}>
          <path d="M43 36.5 73 35.6" stroke="#d9a24a" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="74" cy="35.6" r="2.6" fill="#e2594c" />
        </g>
        <path d="M26 31c6-2.5 15-1 21.5 5.5C42 41.5 33 43.5 27.5 41c-4-2-4.5-8-1.5-10Z" fill="#2f8a5c" />
        <path d="M33 38.5c4 .6 7.5 0 10.5-1.7M31.5 35c4 .4 8 .4 12 1" fill="none" stroke="#7fcf9b" strokeWidth="1.3" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/** Bindu. Leans in and opens wide eyes while asking, and keeps leaning (`lean`) while she waits for your answer. */
export function BinduArt({ size, talking, beat, mood = "calm", lean = false }: { size: number; talking: boolean; beat: number; mood?: Mood; lean?: boolean }) {
  const wide = talking || lean;
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" className="block overflow-visible">
      {/* coils */}
      <path d="M50 50c5 0 9-1 11-5-1 8-6 12-13 12Z" fill="#d79c2c" />
      <ellipse cx="30" cy="54" rx="22" ry="8" fill="#d79c2c" />
      <ellipse cx="29" cy="46.5" rx="16.5" ry="7" fill="#eeb840" />
      <path d="M12 53c1.5 2.5 4 4.5 7 5.5M27 61.5c3 .3 6 .1 9-.6M43 59c2.5-1 5-2.7 6.5-4.8M17 50.5c3 2 6 2.8 9.5 3M33 53.5c3.5-.3 7-1.3 9.5-3" fill="none" stroke="#8d7ad8" strokeWidth="2.6" strokeLinecap="round" />
      <g className={cn("buddy-neck", wide && "buddy-neck-lean", mood === "happy" && "buddy-cheer")} style={{ transformOrigin: "27px 46px" }}>
        <path d="M21 47c-3-9 0-14 3-19h12c-2 6-4 11-1 19-3 3-10 3-14 0Z" fill="#eeb840" />
        <path d="M22.5 38.5c3.5 1.5 7 1.5 10.5 0M23.5 33c3.5 1.2 7 1.2 10 0" fill="none" stroke="#8d7ad8" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M15 20C15 10.5 22 5 31 5s17 5.5 17 14-7 12.5-17 12.5S15 28.5 15 20Z" fill="#f6c955" />
        <circle cx="26" cy="16.5" r={wide ? 5.8 : 5.3} fill="#fffdf7" />
        <circle cx="39" cy="16.5" r={wide ? 5.8 : 5.3} fill="#fffdf7" />
        {mood === "happy" ? (
          <path d="M23 17.5c1-2.6 5-2.6 6 0M36 17.5c1-2.6 5-2.6 6 0" fill="none" stroke="#2a2420" strokeWidth="2" strokeLinecap="round" />
        ) : (
          <>
            <circle cx="27.2" cy="15.8" r="2.9" fill="#2a2420" />
            <circle cx="40.2" cy="15.8" r="2.9" fill="#2a2420" />
            <circle cx="28.2" cy="14.8" r="1" fill="#fff" />
            <circle cx="41.2" cy="14.8" r="1" fill="#fff" />
          </>
        )}
        <circle cx="20" cy="23.5" r="2.2" fill="#ef9a6a" opacity=".7" />
        <circle cx="45" cy="23.5" r="2" fill="#ef9a6a" opacity=".7" />
        {talking ? (
          <ellipse key={`m${beat}`} className="buddy-mouth" style={{ transformOrigin: "33px 25.5px" }} cx="33" cy="26" rx="3.6" ry="2.8" fill="#7a3530" />
        ) : (
          <path d="M29 25c2 2.3 6 2.3 8 0" fill="none" stroke="#7a4b12" strokeWidth="1.8" strokeLinecap="round" />
        )}
      </g>
    </svg>
  );
}
