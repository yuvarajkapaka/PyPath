import type { TargetAndTransition, Transition, Variants } from "motion/react";

/** Snappy spring for presses, toggles and small UI. */
export const spring: Transition = { type: "spring", stiffness: 520, damping: 34, mass: 0.7 };

/** Softer spring for cards, panels and page content. */
export const softSpring: Transition = { type: "spring", stiffness: 280, damping: 30, mass: 0.9 };

/** Gentle, non-bouncy ease for fades. */
export const ease: Transition = { duration: 0.28, ease: [0.22, 1, 0.36, 1] };

/** Strong ease-out: quick to arrive, long gentle settle. Use for anything entering. */
export const easeOut = [0.22, 1, 0.36, 1] as const;
/** For things leaving: starts gently, gets out of the way fast. */
export const easeIn = [0.55, 0, 1, 0.45] as const;

/**
 * Press feedback for solid buttons: the face sinks onto its bottom edge.
 * No hover lift: hover only changes colour, so nothing jumps under the cursor.
 */
export const press: TargetAndTransition = { y: 1, scale: 0.985 };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.42, ease: easeOut } },
};

/** A small mark landing: used for checklist ticks. Starts at 0.6, never 0. */
export const tick: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 500, damping: 22 } },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: ease },
};

export const staggerContainer = (stagger = 0.07, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren } },
});

/** Smaller "no" for big surfaces (the whole editor card): large things move less. */
export const nudge: TargetAndTransition = {
  x: [0, -6, 5, -3, 2, 0],
  transition: { duration: 0.34, ease: "easeOut" },
};

/** Horizontal "no" shake used for wrong answers and failed checks. */
export const shake: TargetAndTransition = {
  x: [0, -10, 9, -7, 5, -2, 0],
  transition: { duration: 0.38, ease: "easeOut" },
};
