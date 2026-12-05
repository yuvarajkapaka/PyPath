import type { TargetAndTransition, Transition, Variants } from "motion/react";

/** Snappy spring for presses, toggles and small UI. */
export const spring: Transition = { type: "spring", stiffness: 520, damping: 34, mass: 0.7 };

/** Softer spring for cards, panels and page content. */
export const softSpring: Transition = { type: "spring", stiffness: 280, damping: 30, mass: 0.9 };

/** Gentle, non-bouncy ease for fades. */
export const ease: Transition = { duration: 0.28, ease: [0.22, 1, 0.36, 1] };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: softSpring },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: ease },
};

export const staggerContainer = (stagger = 0.07, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren } },
});

/** Horizontal "no" shake used for wrong answers and failed checks. */
export const shake: TargetAndTransition = {
  x: [0, -10, 9, -7, 5, -2, 0],
  transition: { duration: 0.38, ease: "easeOut" },
};
