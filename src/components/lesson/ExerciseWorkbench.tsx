import { useCallback, useEffect, useRef, useState } from "react";
import { Workbench } from "@/components/editor/Workbench";
import { isPass } from "@/components/editor/TestResultCard";
import type { Exercise } from "@/content/types";
import type { RunMode, RunResult } from "@/python/protocol";
import { useProgress } from "@/store/progressStore";

/**
 * Workbench wired to progress: code auto-saves, Check records attempts and XP.
 */
export function ExerciseWorkbench({
  exercise,
  lessonId,
  lessonExerciseIds,
  challenge,
  layout = "stack",
  maxLines = 18,
}: {
  exercise: Exercise;
  lessonId?: string;
  lessonExerciseIds?: string[];
  challenge?: boolean;
  layout?: "stack" | "side";
  maxLines?: number;
}) {
  const savedCode = useProgress((s) => s.exercises[exercise.id]?.code);
  const saveCode = useProgress((s) => s.saveCode);
  const recordCheck = useProgress((s) => s.recordCheck);
  const [code, setCode] = useState(savedCode ?? exercise.starter);
  const [reward, setReward] = useState<number | undefined>(undefined);
  const latest = useRef(code);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Pick up code put there from elsewhere (e.g. "Use this solution").
  useEffect(() => {
    if (savedCode !== undefined && savedCode !== latest.current) {
      latest.current = savedCode;
      setCode(savedCode);
    }
  }, [savedCode]);

  // Auto-save, debounced so typing stays smooth.
  const onCodeChange = useCallback(
    (c: string) => {
      latest.current = c;
      setCode(c);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => saveCode(exercise.id, c), 400);
    },
    [exercise.id, saveCode],
  );
  useEffect(
    () => () => {
      clearTimeout(timer.current);
      if (latest.current !== (useProgress.getState().exercises[exercise.id]?.code ?? exercise.starter)) {
        saveCode(exercise.id, latest.current);
      }
    },
    [exercise.id, exercise.starter, saveCode],
  );

  const onResult = useCallback(
    (res: RunResult, mode: RunMode) => {
      if (mode !== "check") return;
      const passed = res.status === "ok" && isPass(res.tests);
      if (res.status === "timeout" || res.status === "stopped" || res.status === "crashed") return;
      const xp = recordCheck({
        exId: exercise.id,
        lessonId,
        difficulty: exercise.difficulty,
        passed,
        challenge,
        lessonExerciseIds,
      });
      setReward(passed ? xp : undefined);
    },
    [recordCheck, exercise.id, exercise.difficulty, lessonId, challenge, lessonExerciseIds],
  );

  return (
    <Workbench
      key={exercise.id}
      initialCode={exercise.starter}
      code={code}
      onCodeChange={onCodeChange}
      tests={exercise.tests}
      initialStdin={exercise.stdin ?? ""}
      checkStdin={exercise.stdin}
      showInput={exercise.stdin ? true : "auto"}
      onResult={onResult}
      passReward={reward}
      layout={layout}
      maxLines={maxLines}
      fileName={`${exercise.id}.py`}
      trackKey={exercise.id}
      emptyOutputText="Write your code, then press Check to run the hidden tests."
      ariaLabel={`Code editor for ${exercise.title}`}
    />
  );
}
