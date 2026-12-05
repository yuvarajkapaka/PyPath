import { AnimatePresence, motion } from "motion/react";
import { useSettings } from "@/store/settingsStore";
import { Icon } from "@/components/ui/Icon";
import { spring } from "@/lib/motion";

export function ThemeToggle() {
  const theme = useSettings((s) => s.theme);
  const toggle = useSettings((s) => s.toggleTheme);
  const isDark = theme === "dark";

  return (
    <motion.button
      type="button"
      onClick={toggle}
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.06 }}
      transition={spring}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Light theme" : "Dark theme"}
      className="glass relative grid size-10 place-items-center overflow-hidden rounded-xl text-ink-2 hover:text-ink"
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: 18, opacity: 0, rotate: -60 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: -18, opacity: 0, rotate: 60 }}
          transition={spring}
          className="inline-flex"
        >
          <Icon name={isDark ? "moon" : "sun"} />
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
