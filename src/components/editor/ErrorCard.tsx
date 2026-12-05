import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Icon } from "@/components/ui/Icon";
import { softSpring } from "@/lib/motion";
import type { FriendlyError } from "@/python/friendlyErrors";

export function ErrorCard({ error }: { error: FriendlyError }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      role="alert"
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ ...softSpring, delay: 0.12 }}
      className="relative overflow-hidden rounded-2xl border border-danger/30 bg-danger/[0.07] p-4"
    >
      <span className="absolute inset-y-0 left-0 w-1 bg-danger/70" aria-hidden="true" />
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <span className="grid size-7 place-items-center rounded-lg bg-danger/15 text-danger">
          <Icon name="bug" size={16} />
        </span>
        <span className="font-mono text-sm font-semibold text-danger">{error.type}</span>
        {error.line ? (
          <span className="rounded-md border border-danger/25 px-1.5 py-0.5 font-mono text-xs text-ink-2">
            line {error.line}
          </span>
        ) : null}
      </div>
      {error.message && <p className="mb-2 font-mono text-[13px] break-words text-ink">{error.message}</p>}
      <p className="text-sm leading-relaxed text-ink-2">{error.explanation}</p>
      {error.suggestion && (
        <p className="mt-2 text-sm text-ink-2">
          Did you mean <code className="inline-code">{error.suggestion}</code>?
        </p>
      )}
      {error.tip && (
        <p className="mt-2 flex gap-2 text-sm text-ink-2">
          <Icon name="bulb" size={16} className="mt-0.5 shrink-0 text-accent-ink" />
          <span>{error.tip}</span>
        </p>
      )}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="mt-3 inline-flex items-center gap-1 rounded-md text-xs font-medium text-muted hover:text-ink"
      >
        <motion.span animate={{ rotate: open ? 90 : 0 }} className="inline-flex">
          <Icon name="chevronRight" size={14} />
        </motion.span>
        {open ? "Hide" : "Show"} Python's full message
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.pre
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <code className="mt-2 block overflow-x-auto rounded-lg bg-code p-3 font-mono text-xs leading-relaxed whitespace-pre text-ink-2">
              {error.traceback}
            </code>
          </motion.pre>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function TimeoutCard({ stopped }: { stopped?: boolean }) {
  return (
    <motion.div
      role="alert"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={softSpring}
      className="flex gap-3 rounded-2xl border border-accent/30 bg-accent/[0.07] p-4"
    >
      <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-accent/15 text-accent-ink">
        <Icon name={stopped ? "stop" : "info"} size={15} />
      </span>
      <div className="text-sm">
        {stopped ? (
          <p className="font-medium text-ink">You stopped the program.</p>
        ) : (
          <>
            <p className="font-medium text-ink">Your code ran too long. Check for an infinite loop.</p>
            <p className="mt-1 text-ink-2">
              A while loop runs forever if its condition never becomes False. Make sure something inside the loop
              changes it.
            </p>
          </>
        )}
      </div>
    </motion.div>
  );
}
