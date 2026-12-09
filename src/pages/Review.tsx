import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Link } from "react-router";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { DrawCheck } from "@/components/ui/DrawCheck";
import { QuestionCard } from "@/components/lesson/Quiz";
import { whenText, useReviewSummary } from "@/components/review/ReviewCard";
import { getLesson, loadLesson } from "@/content";
import type { Lesson } from "@/content/types";
import { dueReviews, lessonReview, REVIEW_DAYS, REVIEW_MASTERED, useProgress } from "@/store/progressStore";
import { dayKey } from "@/lib/spaced";
import { REVIEW_SESSION, reviewQuestions, type ReviewQuestion } from "@/lib/review";
import { burst } from "@/lib/confetti";
import { spring } from "@/lib/motion";
import { cn } from "@/lib/cn";

interface Result {
  passed: boolean;
  stage: number;
  xp: number;
}

/** Stage dots: how far a lesson is along 1 → 3 → 7 → 15 days. */
function StageDots({ stage, className }: { stage: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1", className)} aria-label={`Review stage ${stage} of ${REVIEW_MASTERED}`}>
      {REVIEW_DAYS.map((d, k) => (
        <span
          key={d}
          title={`${d}-day review`}
          className={cn("h-1.5 w-4 rounded-full transition-colors duration-500", k < stage ? "bg-success" : "bg-line-2")}
        />
      ))}
    </span>
  );
}

/**
 * Daily review: finished lessons come back after 1, 3, 7 and 15 days with two questions each.
 * Both right = the lesson moves to the next interval; a miss brings it back tomorrow.
 */
export default function Review() {
  const today = useMemo(() => dayKey(), []);
  // The session is fixed when the page opens, so grading a lesson doesn't reshuffle the list.
  const [queue] = useState(() => dueReviews(useProgress.getState(), today).slice(0, REVIEW_SESSION));
  const [stages] = useState(() => Object.fromEntries(queue.map((id) => [id, lessonReview(useProgress.getState(), id)?.stage ?? 0])));
  const [lessons, setLessons] = useState<Lesson[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [pos, setPos] = useState(0);
  const [answers, setAnswers] = useState<Record<string, (number | null)[]>>({});
  const [results, setResults] = useState<Record<string, Result>>({});
  const record = useProgress((s) => s.recordLessonReview);
  const topRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let live = true;
    Promise.all(queue.map((id) => loadLesson(id))).then(
      (ls) => live && setLessons(ls),
      () => live && setFailed(true),
    );
    return () => {
      live = false;
    };
  }, [queue]);

  const questions = useMemo(
    () => Object.fromEntries((lessons ?? []).map((l) => [l.id, reviewQuestions(l, stages[l.id] ?? 0, today)])) as Record<string, ReviewQuestion[]>,
    [lessons, stages, today],
  );

  const finished = lessons !== null && pos >= queue.length;
  const passedCount = Object.values(results).filter((r) => r.passed).length;
  const xp = Object.values(results).reduce((a, r) => a + r.xp, 0);

  useEffect(() => {
    if (finished && passedCount === queue.length && queue.length > 0) {
      const t = setTimeout(() => burst(doneRef.current, true), 250);
      return () => clearTimeout(t);
    }
  }, [finished, passedCount, queue.length]);

  function answer(lessonId: string, qi: number, choice: number) {
    const qs = questions[lessonId];
    const cur = answers[lessonId] ?? qs.map(() => null);
    if (cur[qi] !== null) return;
    const next = cur.slice();
    next[qi] = choice;
    setAnswers((a) => ({ ...a, [lessonId]: next }));
    if (next.every((x) => x !== null) && !results[lessonId]) {
      const passed = next.every((x, k) => x === qs[k].answer);
      setResults((r) => ({ ...r, [lessonId]: { passed, ...record(lessonId, passed) } }));
    }
  }

  function goNext() {
    setPos((p) => p + 1);
    requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }));
  }

  return (
    <Container className="max-w-3xl pt-10 pb-16">
      <div ref={topRef} className="scroll-mt-24" />
      <PageHeader
        eyebrow="Daily review"
        title="Keep it fresh"
        subtitle="Finished lessons come back after 1, 3, 7 and 15 days. Answer both questions right and a lesson waits longer next time."
      />

      {queue.length === 0 ? (
        <NothingDue />
      ) : failed ? (
        <p className="rounded-2xl border border-danger/40 bg-danger/10 p-4 text-sm text-ink">
          The lessons couldn't load. Check your connection and reload the page.
        </p>
      ) : !lessons ? (
        <div className="h-64 animate-pulse rounded-[var(--radius-card)] bg-surface" aria-label="Loading questions" />
      ) : (
        <>
          {/* session progress */}
          <div className="mb-6 flex items-center gap-1.5" aria-label={`Lesson ${Math.min(pos + 1, queue.length)} of ${queue.length}`}>
            {queue.map((id, k) => {
              const r = results[id];
              return (
                <span key={id} className="relative h-2 flex-1 overflow-hidden rounded-full bg-line-2">
                  <motion.span
                    className={cn("absolute inset-y-0 left-0 rounded-full", r ? (r.passed ? "bg-success" : "bg-danger") : "bg-accent")}
                    initial={false}
                    animate={{ width: r ? "100%" : k === pos ? "35%" : "0%" }}
                    transition={spring}
                  />
                </span>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {!finished ? (
              <LessonRound
                key={queue[pos]}
                lesson={lessons[pos]}
                index={pos}
                total={queue.length}
                stage={stages[queue[pos]] ?? 0}
                questions={questions[queue[pos]]}
                answers={answers[queue[pos]] ?? questions[queue[pos]].map(() => null)}
                result={results[queue[pos]]}
                onAnswer={(qi, c) => answer(queue[pos], qi, c)}
                onNext={goNext}
                last={pos === queue.length - 1}
              />
            ) : (
              <motion.section
                key="done"
                ref={doneRef}
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={spring}
                className="glass rounded-[var(--radius-card)] p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center gap-4">
                  <span
                    className={cn(
                      "grid size-14 place-items-center rounded-2xl font-display text-xl font-bold",
                      passedCount === queue.length ? "bg-success/15 text-success" : "bg-accent/15 text-accent-ink",
                    )}
                  >
                    {passedCount === queue.length ? <DrawCheck size={32} /> : `${passedCount}/${queue.length}`}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-xl font-semibold">
                      {passedCount === queue.length ? "You remembered everything!" : passedCount > 0 ? "Nice recall!" : "Good practice!"}
                    </h2>
                    <p className="text-sm text-muted">
                      {xp > 0 ? `+${xp} XP. ` : ""}
                      {passedCount < queue.length ? "Missed lessons come back tomorrow, so they'll stick next time." : "Each lesson now waits longer before its next review."}
                    </p>
                  </div>
                </div>
                <ul className="mt-5 divide-y divide-line rounded-xl border border-line">
                  {queue.map((id) => {
                    const r = results[id];
                    const meta = getLesson(id);
                    const state = lessonReview(useProgress.getState(), id);
                    return (
                      <li key={id} className="flex flex-wrap items-center gap-3 px-3.5 py-2.5 text-sm">
                        <Icon name={r?.passed ? "check" : "reset"} size={15} strokeWidth={3} className={r?.passed ? "text-success" : "text-danger"} />
                        <span className="min-w-0 flex-1 font-medium text-ink">{meta?.title ?? id}</span>
                        <StageDots stage={r?.stage ?? 0} />
                        <span className="w-28 text-right text-xs text-muted">
                          {r && r.stage >= REVIEW_MASTERED ? "mastered" : state?.due ? `back ${whenText(state.due)}` : ""}
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  <ButtonLink to="/learn">
                    Back to the path <Icon name="arrowRight" size={16} />
                  </ButtonLink>
                  <ButtonLink to="/progress" variant="secondary">
                    See progress
                  </ButtonLink>
                </div>
              </motion.section>
            )}
          </AnimatePresence>
        </>
      )}
    </Container>
  );
}

function LessonRound({
  lesson,
  index,
  total,
  stage,
  questions,
  answers,
  result,
  onAnswer,
  onNext,
  last,
}: {
  lesson: Lesson;
  index: number;
  total: number;
  stage: number;
  questions: ReviewQuestion[];
  answers: (number | null)[];
  result?: Result;
  onAnswer: (qi: number, choice: number) => void;
  onNext: () => void;
  last: boolean;
}) {
  const nextRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (result) nextRef.current?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "nearest" });
  }, [result]);
  return (
    <motion.section
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -24, transition: { duration: 0.15 } }}
      transition={spring}
      aria-label={`Review: ${lesson.title}`}
      className="space-y-4"
    >
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
            Lesson {index + 1} of {total} · {lesson.topic}
          </p>
          <h2 className="text-2xl font-semibold">{lesson.title}</h2>
        </div>
        <span className="flex items-center gap-2 text-xs text-muted">
          <StageDots stage={result ? result.stage : stage} />
          {stage === 0 ? "first review" : `${REVIEW_DAYS[stage - 1]}-day review passed`}
        </span>
      </div>

      {questions.map((q, qi) => (
        <QuestionCard key={qi} q={q} index={qi} chosen={answers[qi]} onAnswer={(c) => onAnswer(qi, c)} preOptions={q.output} />
      ))}

      <div ref={nextRef} className="scroll-mb-6">
        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={spring}
              className={cn(
                "flex flex-wrap items-center gap-3 rounded-2xl border p-4",
                result.passed ? "border-success/40 bg-success/[0.08]" : "border-danger/35 bg-danger/[0.07]",
              )}
            >
              <span className={cn("grid size-10 place-items-center rounded-xl", result.passed ? "bg-success/15 text-success" : "bg-danger/15 text-danger")}>
                {result.passed ? <DrawCheck size={24} /> : <Icon name="reset" size={18} />}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-ink">
                  {result.passed
                    ? result.stage >= REVIEW_MASTERED
                      ? "Mastered! This lesson won't come back."
                      : `Remembered! See you again in ${REVIEW_DAYS[result.stage]} days.`
                    : "Not quite. This lesson comes back tomorrow."}
                </p>
                <p className="text-sm text-muted">
                  {result.passed ? `+${result.xp} XP` : (
                    <>
                      Want a refresher?{" "}
                      <Link to={`/lesson/${lesson.id}`} className="font-medium text-primary-2 underline-offset-2 hover:underline">
                        Open the lesson
                      </Link>
                    </>
                  )}
                </p>
              </div>
              <Button onClick={onNext} autoFocus>
                {last ? "See results" : "Next lesson"} <Icon name="arrowRight" size={16} />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}

function NothingDue() {
  const { finished, next, mastered } = useReviewSummary();
  return (
    <div className="glass flex flex-col items-center rounded-[var(--radius-card)] p-8 text-center">
      <span className="mb-4 grid size-14 place-items-center rounded-2xl bg-success/15 text-success">
        {finished === 0 ? <Icon name="book" size={26} /> : <DrawCheck size={32} />}
      </span>
      <h2 className="text-xl font-semibold">{finished === 0 ? "Nothing to review yet" : "All caught up!"}</h2>
      <p className="mt-1 max-w-md text-sm text-muted">
        {finished === 0
          ? "Finish a lesson and it will come back here the next day, so it sticks."
          : next
            ? `Your next review is due ${whenText(next)}.${mastered ? ` ${mastered} lesson${mastered === 1 ? "" : "s"} mastered so far.` : ""}`
            : "Every finished lesson is mastered. Finish another lesson to review it."}
      </p>
      <ButtonLink to="/learn" className="mt-5">
        Back to the path <Icon name="arrowRight" size={16} />
      </ButtonLink>
    </div>
  );
}
