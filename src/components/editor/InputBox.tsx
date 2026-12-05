import { useId } from "react";
import { AnimatePresence, motion } from "motion/react";

export function InputBox({ open, value, onChange }: { open: boolean; value: string; onChange: (v: string) => void }) {
  const id = useId();
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden border-t border-line"
        >
          <div className="px-4 py-3">
            <label
              htmlFor={id}
              className="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 text-xs font-medium text-ink-2"
            >
              <span>Input</span>
              <span className="font-normal text-muted">One value per line. Each input() takes the next line.</span>
            </label>
            <textarea
              id={id}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              rows={Math.min(Math.max(value.split("\n").length, 2), 6)}
              spellCheck={false}
              placeholder={"Ravi\n25"}
              className="w-full resize-y rounded-xl border border-line bg-code px-3 py-2 font-mono text-[13px] leading-relaxed text-ink placeholder:text-muted/50 focus:border-primary-2/60 focus:outline-none"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
