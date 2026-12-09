import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { QuizQuestion } from "@/content/types";
import { CodeBlock } from "./CodeBlock";
import { Rich } from "./RichText";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { useProgress } from "@/store/progressStore";
import { shake, spring } from "@/lib/motion";
import { cn } from "@/lib/cn";

/** Part 6: three multiple-choice questions, each explained after answering. */
export function Quiz({ lessonId, questions }: { lessonId: string; questions: QuizQuestion[] }) {
  const progress = useProgress((s) => s.quizzes[lessonId]);
  const answerQuiz = useProgress((s) => s.answerQuiz);
  const resetQuiz = useProgress((s) => s.resetQuiz);
  const answers = progress?.answers ?? questions.map(() => null);
  const done = answers.every((a) => a !== null);
  const score = answers.filter((a, i) => a === questions[i].answer).length;

  return (
    <div className="space-y-4">
      {questions.map((q, qi) => (
        <QuestionCard
          key={qi}
          q={q}
          index={qi}
          chosen={answers[qi]}
          onAnswer={(choice) => answerQuiz(lessonId, qi, choice, choice === q.answer, questions.length)}
        />
      ))}

      <AnimatePresence>
        {done && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={spring}
            className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-surface p-4"
          >
            <span
              className={cn(
                "grid size-11 place-items-center rounded-xl font-display text-lg font-bold",
                score === questions.length ? "bg-success/15 text-success" : "bg-accent/15 text-accent-ink",
              )}
            >
              {score}/{questions.length}
            </span>
            <div className="flex-1">
              <p className="font-semibold">
                {score === questions.length ? "Perfect score!" : score >= 2 ? "Nice work!" : "Keep going, you're learning!"}
              </p>
              <p className="text-sm text-muted">Each correct answer earns 5 XP (once per question).</p>
            </div>
            <Button size="sm" variant="secondary" onClick={() => resetQuiz(lessonId)}>
              <Icon name="reset" size={14} /> Try again
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * Output text whose spaces at the start or end matter ("  hello" vs "hello"): those spaces are
 * shown as faint dots, since HTML would otherwise hide them and the options would look the same.
 */
function EdgeSpaces({ text }: { text: string }) {
  const m = /^( *)(.*?)( *)$/s.exec(text)!;
  const dots = (n: number) =>
    n > 0 && (
      <span aria-hidden="true" className="text-muted/70 select-none" title={`${n} space${n === 1 ? "" : "s"}`}>
        {"·".repeat(n)}
      </span>
    );
  return (
    <>
      {dots(m[1].length)}
      <span className="whitespace-pre">{m[2]}</span>
      {dots(m[3].length)}
      {(m[1] || m[3]) && <span className="sr-only">{` (${m[1].length} spaces before, ${m[3].length} after)`}</span>}
    </>
  );
}

const hasEdgeSpaces = (t: string) => /^ | $/m.test(t);

/** Short options with code symbols (like `a == b` or `[1, 2]`) are shown as code. */
function looksLikeCode(opt: string) {
  return !opt.includes("`") && opt.length <= 18 && /[()[\]{}"'=*.:]/.test(opt);
}

export function QuestionCard({
  q,
  index,
  chosen,
  onAnswer,
  preOptions,
}: {
  q: QuizQuestion;
  index: number;
  chosen: number | null;
  onAnswer: (i: number) => void;
  /** Show options as program output (keeps line breaks), e.g. for "What will this print?". */
  preOptions?: boolean;
}) {
  const reduce = useReducedMotion();
  const answered = chosen !== null;
  return (
    <div className="glass rounded-[var(--radius-card)] p-4 sm:p-5">
      <p className="mb-3 font-medium text-ink">
        <span className="mr-2 font-mono text-sm text-muted">Q{index + 1}.</span>
        <Rich text={q.question} />
      </p>
      {q.code && <CodeBlock code={q.code} className="mb-3" />}
      <div role="radiogroup" aria-label={`Question ${index + 1}`} className="grid gap-2 sm:grid-cols-2">
        {q.options.map((opt, i) => {
          const isRight = i === q.answer;
          const isChosen = chosen === i;
          const good = answered && isRight;
          const bad = answered && isChosen && !isRight;
          return (
            <motion.button
              key={i}
              type="button"
              role="radio"
              aria-checked={isChosen}
              disabled={answered}
              onClick={() => onAnswer(i)}
              initial={false}
              animate={bad && !reduce ? shake : good && isChosen ? { scale: [1, 1.04, 1] } : { scale: 1 }}
              whileHover={answered ? undefined : { y: -2 }}
              whileTap={answered ? undefined : { scale: 0.97 }}
              transition={spring}
              className={cn(
                "flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-sm transition-[border-color,background-color,box-shadow,opacity] duration-200 disabled:cursor-default",
                good
                  ? "border-success/60 bg-success/10 text-ink shadow-[0_0_0_3px_color-mix(in_oklab,var(--success)_18%,transparent),0_6px_24px_-8px_var(--success)]"
                  : bad
                    ? "border-danger/60 bg-danger/10 text-ink"
                    : "border-line bg-surface text-ink-2 hover:border-line-2 hover:text-ink",
                answered && !good && !bad && "opacity-55",
              )}
            >
              <span
                className={cn(
                  "grid size-6 shrink-0 place-items-center rounded-md border font-mono text-xs",
                  good ? "border-success bg-success text-[#06281a]" : bad ? "border-danger bg-danger text-white" : "border-line-2",
                )}
              >
                {good ? <Icon name="check" size={13} strokeWidth={3} /> : bad ? <Icon name="x" size={13} strokeWidth={3} /> : String.fromCharCode(65 + i)}
              </span>
              {preOptions || hasEdgeSpaces(opt) ? (
                <pre className="min-w-0 font-mono text-[13px] leading-relaxed whitespace-pre-wrap text-ink">
                  {opt.split("\n").map((line, k) => (
                    <span key={k} className="block min-h-[1lh]">
                      <EdgeSpaces text={line} />
                    </span>
                  ))}
                </pre>
              ) : (
                <span className="min-w-0 break-words">
                  <Rich text={looksLikeCode(opt) ? "`" + opt + "`" : opt} />
                </span>
              )}
            </motion.button>
          );
        })}
      </div>
      <AnimatePresence initial={false}>
        {answered && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="mt-3 flex gap-2 text-sm leading-relaxed text-ink-2">
              <Icon
                name={chosen === q.answer ? "check" : "info"}
                size={16}
                className={cn("mt-0.5 shrink-0", chosen === q.answer ? "text-success" : "text-accent-ink")}
              />
              <span>
                <strong className="text-ink">{chosen === q.answer ? "Correct. " : "Not quite. "}</strong>
                <Rich text={q.explanation} />
              </span>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
