import { AnimatePresence, motion } from "motion/react";
import { Icon } from "@/components/ui/Icon";
import { Spinner } from "@/components/ui/Spinner";
import { easeOut, press, spring } from "@/lib/motion";
import { cn } from "@/lib/cn";

/**
 * Run / Check button that morphs into a compact spinner while code runs.
 * The width change uses a layout (transform) animation.
 */
export function RunButton({
  running,
  onClick,
  label = "Run",
  icon = "play",
  variant = "primary",
  disabled,
  title,
}: {
  running: boolean;
  onClick: () => void;
  label?: string;
  icon?: "play" | "check" | "eye";
  variant?: "primary" | "accent" | "secondary" | "dsa";
  disabled?: boolean;
  title?: string;
}) {
  const styles =
    variant === "primary"
      ? "text-white bg-primary hover:bg-[color-mix(in_oklab,var(--primary)_88%,white)] shadow-[inset_0_-2px_0_rgb(0_0_0/0.22),inset_0_1px_0_rgb(255_255_255/0.12)] active:shadow-[inset_0_-1px_0_rgb(0_0_0/0.22),inset_0_1px_0_rgb(255_255_255/0.08)]"
      : variant === "dsa"
        ? "text-[#17112e] bg-dsa hover:bg-[color-mix(in_oklab,var(--dsa)_88%,white)] shadow-[inset_0_-2px_0_rgb(0_0_0/0.22),inset_0_1px_0_rgb(255_255_255/0.12)] active:shadow-[inset_0_-1px_0_rgb(0_0_0/0.22),inset_0_1px_0_rgb(255_255_255/0.08)]"
        : variant === "accent"
        ? "text-[#241a00] bg-accent hover:bg-[color-mix(in_oklab,var(--accent)_88%,white)] shadow-[inset_0_-2px_0_rgb(0_0_0/0.22),inset_0_1px_0_rgb(255_255_255/0.12)] active:shadow-[inset_0_-1px_0_rgb(0_0_0/0.22),inset_0_1px_0_rgb(255_255_255/0.08)]"
        : "text-ink border border-line-2 bg-surface-2 hover:border-primary-2/50";

  return (
    <motion.button
      type="button"
      layout
      onClick={onClick}
      disabled={disabled || running}
      title={title}
      aria-busy={running}
      whileTap={running || disabled ? undefined : press}
      transition={spring}
      style={{ borderRadius: running ? 999 : 12 }}
      className={cn(
        "relative inline-flex h-10 items-center justify-center overflow-hidden text-sm font-semibold disabled:cursor-default",
        running ? "w-10" : "px-4",
        disabled && !running && "opacity-50",
        styles,
      )}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {running ? (
          <motion.span
            key="spin"
            initial={{ opacity: 0, scale: 0.8, filter: "blur(2px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.9, filter: "blur(2px)", transition: { duration: 0.1 } }}
            transition={{ duration: 0.18, ease: easeOut }}
            className="inline-flex"
          >
            <Spinner size={18} />
            <span className="sr-only">Running</span>
          </motion.span>
        ) : (
          <motion.span
            key="label"
            layout="position"
            initial={{ opacity: 0, scale: 0.9, filter: "blur(2px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.95, filter: "blur(2px)", transition: { duration: 0.1 } }}
            transition={{ duration: 0.18, ease: easeOut }}
            className="inline-flex items-center gap-2 whitespace-nowrap"
          >
            <Icon name={icon} size={icon === "play" ? 14 : 16} strokeWidth={icon === "check" ? 3 : 2} />
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
