import type { ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Exercise } from "@/content/types";
import { Paragraphs, Rich } from "./RichText";
import { CodeBlock } from "./CodeBlock";
import { DifficultyTag } from "./Section";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { DrawCheck } from "@/components/ui/DrawCheck";
import { emptyExercise, useProgress } from "@/store/progressStore";
import { cn } from "@/lib/cn";

const expand = {
  initial: { height: 0, opacity: 0 },
  animate: { height: "auto", opacity: 1 },
  exit: { height: 0, opacity: 0 },
  transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const },
};

export function ExerciseCard({
  exercise,
  index,
  active,
  onOpen,
  inline,
  children,
  headingAs: Heading = "h3",
  hideOpen = false,
}: {
  exercise: Exercise;
  index: number;
  active: boolean;
  onOpen: () => void;
  /** On small screens the editor renders inside the card. */
  inline: boolean;
  children?: ReactNode;
  /** Use "h1" when the card is the page's main content (practice challenges). */
  headingAs?: "h1" | "h2" | "h3";
  /** Hide the "Open in editor" button (when the editor is always visible). */
  hideOpen?: boolean;
}) {
  const state = useProgress((s) => s.exercises[exercise.id]) ?? emptyExercise;
  const unlockHint = useProgress((s) => s.unlockHint);
  const showSolution = useProgress((s) => s.showSolution);
  const saveCode = useProgress((s) => s.saveCode);
  const solutionUnlocked = state.attempts >= 2 || state.solved;
  const triesLeft = Math.max(0, 2 - state.attempts);

  return (
    <article
      aria-labelledby={`${exercise.id}-title`}
      className={cn(
        "glass rounded-[var(--radius-card)] p-4 transition-[border-color,box-shadow] duration-300 sm:p-5",
        active && !inline && "border-primary-2/50 shadow-[0_0_0_1px_color-mix(in_oklab,var(--primary-2)_35%,transparent),0_12px_40px_-14px_color-mix(in_oklab,var(--primary)_70%,transparent)]",
      )}
    >
      <header className="mb-3 flex flex-wrap items-center gap-2">
        {index >= 0 && (
          <span className="grid size-7 place-items-center rounded-lg bg-surface-2 font-mono text-sm font-bold text-ink-2">
            {index + 1}
          </span>
        )}
        <Heading
          id={`${exercise.id}-title`}
          className={Heading === "h1" ? "text-2xl font-semibold sm:text-3xl" : "text-lg font-semibold"}
        >
          {exercise.title}
        </Heading>
        <DifficultyTag level={exercise.difficulty} />
        <span className="ml-auto">
          {state.solved ? (
            <span className="inline-flex items-center gap-1 text-sm font-medium text-success">
              <DrawCheck size={20} /> Solved
            </span>
          ) : state.attempts > 0 ? (
            <span className="text-xs text-muted">
              {state.attempts} {state.attempts === 1 ? "try" : "tries"}
            </span>
          ) : null}
        </span>
      </header>

      <Paragraphs items={exercise.prompt} className="space-y-2 leading-relaxed text-ink-2" />

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {hideOpen ? null : !inline ? (
          <Button size="sm" variant={active ? "secondary" : "primary"} onClick={onOpen} aria-pressed={active}>
            {active ? (
              <>
                <Icon name="code" size={14} /> In the editor
              </>
            ) : (
              <>
                Open in editor <Icon name="arrowRight" size={14} />
              </>
            )}
          </Button>
        ) : (
          !active && (
            <Button size="sm" onClick={onOpen}>
              <Icon name="code" size={14} /> Start coding
            </Button>
          )
        )}
        {state.hints < 2 && (
          <Button size="sm" variant="ghost" onClick={() => unlockHint(exercise.id)}>
            <Icon name="bulb" size={14} /> {state.hints === 0 ? "Need a hint?" : "Show hint 2"}
          </Button>
        )}
        {!state.solutionShown && (
          <Button
            size="sm"
            variant="ghost"
            disabled={!solutionUnlocked}
            onClick={() => showSolution(exercise.id)}
            title={solutionUnlocked ? "Show the solution" : "Unlocks after 2 tries"}
          >
            <Icon name={solutionUnlocked ? "eye" : "lock"} size={14} />
            {solutionUnlocked ? "Show solution" : `Solution unlocks in ${triesLeft} ${triesLeft === 1 ? "try" : "tries"}`}
          </Button>
        )}
      </div>

      <AnimatePresence initial={false}>
        {state.hints > 0 && (
          <motion.div key="hints" {...expand} className="overflow-hidden">
            <ol className="mt-4 space-y-2">
              {exercise.hints.slice(0, state.hints).map((h, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-2.5 rounded-xl border border-accent/25 bg-accent/[0.06] p-3 text-sm leading-relaxed text-ink-2"
                >
                  <span className="shrink-0 pt-0.5 font-mono text-xs font-bold whitespace-nowrap text-accent-ink">
                    Hint {i + 1}
                  </span>
                  <span>
                    <Rich text={h} />
                  </span>
                </motion.li>
              ))}
            </ol>
          </motion.div>
        )}
        {state.solutionShown && (
          <motion.div key="solution" {...expand} className="overflow-hidden">
            <div className="mt-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-ink">Solution</p>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    saveCode(exercise.id, exercise.solution);
                    onOpen();
                  }}
                >
                  <Icon name="copy" size={14} /> Put it in the editor
                </Button>
              </div>
              <CodeBlock code={exercise.solution} tone="good" />
              {state.usedSolution && !state.solved && (
                <p className="mt-2 text-xs text-muted">Run Check with it to finish. You'll get half XP for this one.</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {inline && children && <div className="mt-4">{children}</div>}
    </article>
  );
}
