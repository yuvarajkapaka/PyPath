import type { ReactNode } from "react";
import { motion } from "motion/react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { fadeUp } from "@/lib/motion";
import { cn } from "@/lib/cn";

/** One numbered part of a lesson. Fades up as it scrolls into view. */
export function Section({
  id,
  step,
  title,
  icon,
  children,
  className,
}: {
  id: string;
  step: number;
  title: string;
  icon: IconName;
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.section
      id={id}
      aria-labelledby={`${id}-title`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.12 }}
      variants={fadeUp}
      className={cn("scroll-mt-24", className)}
    >
      <header className="mb-4 flex items-center gap-3">
        <span className="relative grid size-9 shrink-0 place-items-center rounded-xl border border-line bg-surface-2 text-primary-2">
          <Icon name={icon} size={18} />
          <span className="absolute -top-1.5 -right-1.5 grid size-4.5 place-items-center rounded-full bg-accent font-mono text-[10px] font-bold text-[#1a1400]">
            {step}
          </span>
        </span>
        <h2 id={`${id}-title`} className="text-xl font-semibold sm:text-2xl">
          {title}
        </h2>
      </header>
      {children}
    </motion.section>
  );
}

export function DifficultyTag({ level }: { level: "easy" | "medium" | "tricky" }) {
  const styles = {
    easy: "border-success/30 bg-success/10 text-success",
    medium: "border-accent/40 bg-accent/10 text-accent-ink",
    tricky: "border-danger/30 bg-danger/10 text-danger",
  }[level];
  const label = { easy: "Easy", medium: "Medium", tricky: "A bit tricky" }[level];
  return (
    <span className={cn("rounded-full border px-2 py-0.5 text-[11px] font-semibold tracking-wide", styles)}>
      {label}
    </span>
  );
}
