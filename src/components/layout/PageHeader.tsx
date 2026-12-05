import type { ReactNode } from "react";
import { motion } from "motion/react";
import { fadeUp, staggerContainer } from "@/lib/motion";

export function PageHeader({
  eyebrow,
  tone,
  title,
  subtitle,
  children,
}: {
  eyebrow?: string;
  /** Colour of the eyebrow: the Python track's yellow (default) or the DSA track's violet. */
  tone?: "python" | "dsa";
  title: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <motion.header initial="hidden" animate="show" variants={staggerContainer(0.07)} className="mb-8 sm:mb-10">
      {eyebrow && (
        <motion.p variants={fadeUp} className={`mb-3 text-xs font-semibold tracking-[0.18em] uppercase ${tone === "dsa" ? "text-dsa-2" : "text-accent-ink"}`}>
          {eyebrow}
        </motion.p>
      )}
      <motion.h1 variants={fadeUp} className="text-3xl font-semibold text-balance sm:text-4xl lg:text-5xl">
        {title}
      </motion.h1>
      {subtitle && (
        <motion.p variants={fadeUp} className="mt-3 max-w-2xl text-base text-pretty text-muted sm:text-lg">
          {subtitle}
        </motion.p>
      )}
      {children && <motion.div variants={fadeUp}>{children}</motion.div>}
    </motion.header>
  );
}
