import { AnimatePresence, motion } from "motion/react";
import type { Lesson } from "@/content/types";
import { Workbench } from "@/components/editor/Workbench";
import { ExerciseWorkbench } from "./ExerciseWorkbench";
import { Icon } from "@/components/ui/Icon";
import { useProgress } from "@/store/progressStore";
import { spring } from "@/lib/motion";
import { cn } from "@/lib/cn";

export type ActiveItem = "example" | 0 | 1 | 2;

const DIFF_LABEL = { easy: "Easy", medium: "Medium", tricky: "Tricky" } as const;

/** Desktop: a sticky panel with tabs for the live example and the 3 exercises. */
export function LessonWorkspace({
  lesson,
  active,
  setActive,
  exampleCode,
  setExampleCode,
}: {
  lesson: Lesson;
  active: ActiveItem;
  setActive: (a: ActiveItem) => void;
  exampleCode: string;
  setExampleCode: (c: string) => void;
}) {
  const exercises = useProgress((s) => s.exercises);
  const tabs: { id: ActiveItem; label: string; solved?: boolean }[] = [
    { id: "example", label: "See it work" },
    ...lesson.exercises.map((e, i) => ({
      id: i as ActiveItem,
      label: `${i + 1} · ${DIFF_LABEL[e.difficulty]}`,
      solved: exercises[e.id]?.solved,
    })),
  ];

  return (
    <div className="space-y-3">
      <div role="tablist" aria-label="Editor" className="glass flex gap-1 overflow-x-auto rounded-2xl p-1">
        {tabs.map((t) => {
          const on = active === t.id;
          return (
            <button
              key={String(t.id)}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setActive(t.id)}
              className={cn(
                "relative flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors",
                on ? "text-ink" : "text-muted hover:text-ink",
              )}
            >
              {on && (
                <motion.span
                  layoutId={`ws-tab-${lesson.id}`}
                  transition={spring}
                  className="absolute inset-0 rounded-xl border border-line-2 bg-surface-2"
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                {t.id === "example" ? <Icon name="play" size={12} /> : null}
                {t.label}
                {t.solved && <Icon name="check" size={14} strokeWidth={3} className="text-success" />}
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={String(active)}
          role="tabpanel"
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -12 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {active === "example" ? (
            <Workbench
              initialCode={lesson.example.code}
              code={exampleCode}
              onCodeChange={setExampleCode}
              initialStdin={lesson.example.stdin ?? ""}
              showInput={lesson.example.stdin ? true : "auto"}
              maxLines={18}
              outputMaxHeight={260}
              fileName="example.py"
              trackKey={`${lesson.id}-example`}
            />
          ) : (
            <div className="space-y-3">
              <p className="px-1 text-sm text-muted">
                Exercise {active + 1}: <span className="font-medium text-ink">{lesson.exercises[active].title}</span>
              </p>
              <ExerciseWorkbench
                exercise={lesson.exercises[active]}
                lessonId={lesson.id}
                lessonExerciseIds={lesson.exercises.map((e) => e.id)}
                maxLines={16}
              />
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
