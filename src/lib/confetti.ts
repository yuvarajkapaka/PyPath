import confetti from "canvas-confetti";

const COLORS = ["#3776AB", "#4F91D0", "#FFD43B", "#FFE873", "#5AD19A", "#ffffff"];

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
  void confetti({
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
