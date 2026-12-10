import { animate } from "motion/react";
import { prefersReducedMotion } from "./flight";

/**
 * Earned XP flies from where it was earned up into the XP ring in the top bar, and the ring
 * only fills when it lands. NavStats holds back its update while a flight is expected.
 */

export const XP_LANDED = "pypath:xp-landed";
let expectedUntil = 0;

/** Say an XP flight is about to start, so the top bar waits for it. */
export function expectXpFlight(ms = 2600) {
  expectedUntil = performance.now() + ms;
}

export function isXpFlightExpected() {
  return performance.now() < expectedUntil;
}

function land() {
  expectedUntil = 0;
  window.dispatchEvent(new Event(XP_LANDED));
}

function visibleTarget(): HTMLElement | null {
  for (const el of document.querySelectorAll<HTMLElement>("[data-xp-target]")) {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth) return el;
  }
  return null;
}

/** Launch a "+N XP" chip from `from` to the XP ring. Lands at once if it can't fly. */
export function flyXp(from: HTMLElement | null, amount: number) {
  const target = visibleTarget();
  if (!from || !target || prefersReducedMotion()) return land();

  const a = from.getBoundingClientRect();
  const b = target.getBoundingClientRect();
  const chip = document.createElement("span");
  chip.textContent = `+${amount} XP`;
  chip.setAttribute("aria-hidden", "true");
  Object.assign(chip.style, {
    position: "fixed",
    left: `${a.left}px`,
    top: `${a.top}px`,
    zIndex: "60",
    pointerEvents: "none",
    padding: "4px 10px",
    borderRadius: "999px",
    background: "var(--accent)",
    color: "#241a00",
    font: "700 14px/1.2 var(--font-mono, monospace)",
    boxShadow: "inset 0 -2px 0 rgb(0 0 0 / .22)",
    whiteSpace: "nowrap",
  });
  document.body.appendChild(chip);
  const c = chip.getBoundingClientRect();
  const dx = b.left + b.width / 2 - (a.left + c.width / 2);
  const dy = b.top + b.height / 2 - (a.top + c.height / 2);

  // A slight arc: lift first, then get pulled into the ring (accelerating, like being collected).
  void animate(
    chip,
    {
      x: [0, dx * 0.25, dx],
      y: [0, Math.min(dy * 0.2, -24), dy],
      scale: [1, 1.05, 0.35],
      opacity: [1, 1, 0.2],
    },
    { duration: 0.75, ease: [0.5, 0, 0.75, 0.2], times: [0, 0.3, 1] },
  ).then(() => {
    chip.remove();
    land();
  });
}
