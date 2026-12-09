import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Icon } from "@/components/ui/Icon";
import { useUpdateReady } from "@/lib/updates";
import { softSpring } from "@/lib/motion";

/**
 * "A new version of PyPath is ready" with a Reload button. Shown when a deploy lands while this tab
 * is open. Progress, exercise, DSA and playground code save as you go, so reloading loses none of it.
 */
export function UpdateToast() {
  const ready = useUpdateReady();
  const [dismissed, setDismissed] = useState(false);
  const show = ready && !dismissed;
  return (
    <div className="pointer-events-none fixed inset-x-3 top-20 z-50 flex justify-center md:inset-x-auto md:top-auto md:right-6 md:bottom-6">
      <AnimatePresence>
        {show && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97, transition: { duration: 0.15 } }}
            transition={softSpring}
            className="glass pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl border border-primary-2/30 px-3.5 py-3 shadow-xl"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary-2">
              <Icon name="sparkles" size={17} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-ink">A new version is ready</p>
              <p className="text-xs text-muted">Your progress and exercise code are saved.</p>
            </div>
            <button
              type="button"
              onClick={() => location.reload()}
              className="shrink-0 rounded-xl bg-gradient-to-b from-primary-2 to-primary px-3 py-1.5 text-sm font-semibold text-white"
            >
              Reload
            </button>
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label="Not now"
              title="Not now"
              className="grid size-7 shrink-0 place-items-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-ink"
            >
              <Icon name="x" size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
