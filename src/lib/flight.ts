import { animate } from "motion/react";

/**
 * Hand-off animations between pages. A page change unmounts the old page before the new one
 * mounts, so motion's shared layoutId can't connect them. Instead the source element records
 * where it was on screen when clicked, and the target flies in from there (a manual FLIP).
 */

interface Origin {
  rect: DOMRect;
  at: number;
}

const origins = new Map<string, Origin>();
/** Older than this, the click was not what brought us here (e.g. back button later). */
const MAX_AGE = 2500;

export function prefersReducedMotion() {
  return typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Call on click: remember where `el` is on screen. */
export function markOrigin(key: string, el: Element | null | undefined) {
  if (!el) return;
  origins.set(key, { rect: el.getBoundingClientRect(), at: performance.now() });
}

/** Read and forget the origin for `key`, if it is fresh. */
export function takeOrigin(key: string): DOMRect | null {
  const o = origins.get(key);
  origins.delete(key);
  if (!o || performance.now() - o.at > MAX_AGE) return null;
  return o.rect;
}

/** Fly `el` from `from` to where it already is. Only transform is animated. */
export function flyFrom(el: HTMLElement, from: DOMRect) {
  if (prefersReducedMotion()) return;
  const to = el.getBoundingClientRect();
  if (!to.width || !to.height) return;
  const dx = from.left - to.left;
  const dy = from.top - to.top;
  const sx = from.width / to.width;
  const sy = from.height / to.height;
  // Too far apart to read as "the same thing moving"; just let the page fade handle it.
  if (Math.hypot(dx, dy) > Math.max(innerWidth, innerHeight) * 1.5) return;
  el.style.transformOrigin = "0 0";
  void animate(
    el,
    { x: [dx, 0], y: [dy, 0], scaleX: [sx, 1], scaleY: [sy, 1] },
    { type: "spring", duration: 0.55, bounce: 0.12 },
  );
}
