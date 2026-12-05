import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Lesson } from "@/content/types";
import { CodeBlock } from "./CodeBlock";
import { Rich } from "./RichText";
import { Icon } from "@/components/ui/Icon";
import { RunButton } from "@/components/editor/RunButton";
import { PythonLoader } from "@/components/editor/PythonLoader";
import { CountUp } from "@/components/ui/CountUp";
import { useCodeRunner, usePythonStatus } from "@/hooks/usePython";
import { useProgress } from "@/store/progressStore";
import { shake, softSpring, spring } from "@/lib/motion";
import { cn } from "@/lib/cn";

/** Part 4: guess the output, then run the code to find out. */
export function PredictOutput({ lesson }: { lesson: Lesson }) {
  const { predict } = lesson;
  const saved = useProgress((s) => s.predicts[lesson.id]);
  const recordPredict = useProgress((s) => s.recordPredict);
  const [choice, setChoice] = useState<number | null>(saved?.choice ?? null);
  const [revealed, setRevealed] = useState<boolean>(!!saved);
  const [reward, setReward] = useState(0);
  const { lines, running, run, result } = useCodeRunner();
  const status = usePythonStatus();
  const reduce = useReducedMotion();
  const correct = choice === predict.answer;

  async function check() {
    if (choice === null) return;
    const res = await run({ code: predict.code });
    if (res.status !== "ok") return;
    setRevealed(true);
    setReward(recordPredict(lesson.id, choice, choice === predict.answer));
  }

  function tryAgain() {
    setRevealed(false);
    setChoice(null);
    setReward(0);
  }

  return (
    <div className="space-y-4">
      <CodeBlock code={predict.code} />
      <p className="font-medium text-ink">What will this print? Pick one, then run it to find out.</p>

      <div role="radiogroup" aria-label="Possible outputs" className="grid gap-2.5 sm:grid-cols-2">
        {predict.options.map((opt, i) => {
          const selected = choice === i;
          const isAnswer = i === predict.answer;
          const showGood = revealed && isAnswer;
          const showBad = revealed && selected && !isAnswer;
          return (
            <motion.button
              key={i}
              type="button"
              role="radio"
              aria-checked={selected}
              disabled={revealed}
              onClick={() => setChoice(i)}
              animate={showBad && !reduce ? shake : showGood ? { scale: [1, 1.03, 1] } : undefined}
              whileHover={revealed ? undefined : { y: -2 }}
              whileTap={revealed ? undefined : { scale: 0.98 }}
              transition={spring}
              className={cn(
                "relative rounded-xl border p-3 text-left transition-[border-color,background-color,box-shadow] duration-200 disabled:cursor-default",
                showGood
                  ? "border-success/60 bg-success/10 shadow-[0_0_0_3px_color-mix(in_oklab,var(--success)_20%,transparent),0_8px_30px_-10px_var(--success)]"
                  : showBad
                    ? "border-danger/60 bg-danger/10"
                    : selected
                      ? "border-primary-2/70 bg-primary/12 shadow-[0_0_0_3px_color-mix(in_oklab,var(--primary)_25%,transparent)]"
                      : "border-line bg-surface hover:border-line-2",
                revealed && !showGood && !showBad && "opacity-55",
              )}
            >
              <span className="absolute top-2 right-2">
                {showGood && <Icon name="check" size={16} strokeWidth={3} className="text-success" />}
                {showBad && <Icon name="x" size={16} strokeWidth={3} className="text-danger" />}
              </span>
              <pre className="font-mono text-[13px] leading-relaxed whitespace-pre-wrap text-ink">{opt}</pre>
            </motion.button>
          );
        })}
      </div>

      {!revealed && (
        <div className="flex items-center gap-3">
          <RunButton running={running} onClick={check} label="Run it" disabled={choice === null} />
          {choice === null && <span className="text-sm text-muted">Choose an answer first.</span>}
        </div>
      )}

      {running && status.phase === "loading" && (
        <div className="glass rounded-xl">
          <PythonLoader status={status} compact />
        </div>
      )}

      <AnimatePresence>
        {revealed && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={softSpring}
            className={cn(
              "rounded-2xl border p-4",
              correct ? "border-success/30 bg-success/[0.07]" : "border-accent/30 bg-accent/[0.06]",
            )}
          >
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className={cn("font-display font-semibold", correct ? "text-success" : "text-accent-ink")}>
                {correct ? "You predicted it!" : "Not this time. Here's what really happens:"}
              </span>
              {reward > 0 && (
                <motion.span
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ ...spring, delay: 0.2 }}
                  className="rounded-lg bg-accent/15 px-2 py-0.5 font-display text-sm font-bold text-accent-ink"
                >
                  <CountUp value={reward} prefix="+" suffix=" XP" />
                </motion.span>
              )}
            </div>
            {(lines.length > 0 || result) && (
              <div className="mb-3 rounded-xl bg-code px-3 py-2 font-mono text-[13px] leading-relaxed">
                <p className="mb-1 text-[11px] font-sans font-semibold tracking-wider text-muted uppercase">Real output</p>
                {lines.map((l, i) => (
                  <motion.div
                    key={l.id}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.08 }}
                    className="whitespace-pre-wrap"
                  >
                    {l.text}
                  </motion.div>
                ))}
              </div>
            )}
            <p className="text-sm leading-relaxed text-ink-2">
              <Rich text={predict.explanation} />
            </p>
            <button
              type="button"
              onClick={tryAgain}
              className="mt-3 inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-muted hover:text-ink"
            >
              <Icon name="reset" size={14} /> Try again
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
