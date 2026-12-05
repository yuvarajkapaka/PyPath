import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";

/** A number that springs up to its value. */
export function CountUp({
  value,
  from = 0,
  prefix = "",
  suffix = "",
  className,
}: {
  value: number;
  from?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const mv = useMotionValue(reduce ? value : from);
  const spring = useSpring(mv, { stiffness: 110, damping: 20, mass: 0.8 });
  const text = useTransform(reduce ? mv : spring, (v) => `${prefix}${Math.round(v).toLocaleString()}${suffix}`);
  useEffect(() => {
    mv.set(value);
  }, [mv, value]);
  return <motion.span className={className}>{text}</motion.span>;
}
