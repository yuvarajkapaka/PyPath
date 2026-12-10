import confetti from "canvas-confetti";

// Our own cannon without the library's blob: Web Worker, which the Content-Security-Policy
// (worker-src 'self') blocks. Drawing on the main thread is fine for a short burst.
let cannon: confetti.CreateTypes | null = null;
function fire(opts: confetti.Options) {
  cannon ??= confetti.create(undefined, { resize: true, useWorker: false, disableForReducedMotion: true });
  return cannon(opts);
}

const COLORS = ["#1a7f75", "#4cc2b4", "#f2c14e", "#f7d47a", "#ef8a5a", "#fff8ec"];

function reduced() {
  return typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** A small burst of confetti coming out of an element (or the middle of the screen). */
export function burst(el?: Element | null, big = false) {
  if (reduced()) return;
  const r = el?.getBoundingClientRect();
  const origin = r
    ? { x: (r.left + r.width / 2) / window.innerWidth, y: (r.top + r.height / 2) / window.innerHeight }
    : { x: 0.5, y: 0.55 };
  void fire({
    particleCount: big ? 140 : 70,
    spread: big ? 100 : 70,
    startVelocity: big ? 42 : 30,
    gravity: 1.1,
    ticks: 170,
    scalar: 0.9,
    origin,
    colors: COLORS,
    zIndex: 60,
    disableForReducedMotion: true,
  });
}
