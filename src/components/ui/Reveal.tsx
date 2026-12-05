import type { ReactNode } from "react";
import { motion, type HTMLMotionProps } from "motion/react";
import { fadeUp, staggerContainer } from "@/lib/motion";

/** Fades its content up the first time it scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  className,
  ...rest
}: { children: ReactNode; delay?: number; className?: string } & HTMLMotionProps<"div">) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={fadeUp}
      transition={{ delay }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Parent that staggers any <RevealItem> children as they enter the viewport. */
export function RevealGroup({
  children,
  stagger = 0.07,
  className,
  as = "div",
}: {
  children: ReactNode;
  stagger?: number;
  className?: string;
  as?: "div" | "ul" | "section";
}) {
  const Comp = as === "ul" ? motion.ul : as === "section" ? motion.section : motion.div;
  return (
    <Comp
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={staggerContainer(stagger)}
      className={className}
    >
      {children}
    </Comp>
  );
}

export function RevealItem({
  children,
  className,
  as = "div",
  ...rest
}: { children: ReactNode; className?: string; as?: "div" | "li" } & HTMLMotionProps<"div">) {
  if (as === "li") {
    return (
      <motion.li variants={fadeUp} className={className}>
        {children}
      </motion.li>
    );
  }
  return (
    <motion.div variants={fadeUp} className={className} {...rest}>
      {children}
    </motion.div>
  );
}
