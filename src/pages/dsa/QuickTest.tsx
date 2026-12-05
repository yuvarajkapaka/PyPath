import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { QuestionCard } from "@/components/lesson/Quiz";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { DrawCheck } from "@/components/ui/DrawCheck";
import { QUICK_TEST } from "@/data/dsa/quickTest";
import { QUICK_TEST_PASS, useDsa } from "@/store/dsaStore";
import { useProgress } from "@/store/progressStore";
import { DSA_XP } from "@/lib/dsa";
import { burst } from "@/lib/confetti";
import { cn } from "@/lib/cn";

/** "I already know Python": 10 questions, 8 to pass, then every DSA step opens. */
export default function QuickTest() {
  const record = useDsa((s) => s.recordQuickTest);
  const best = useDsa((s) => s.quickTest);
  const awardXp = useProgress((s) => s.awardXp);
  const reduce = useReducedMotion();
  const [started, setStarted] = useState(false);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => QUICK_TEST.map(() => null));
  const [finished, setFinished] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const total = QUICK_TEST.length;
  const score = answers.filter((a, k) => a === QUICK_TEST[k].answer).length;
  const passed = score >= QUICK_TEST_PASS;

  const finish = () => {
    const wasPassed = best?.passed ?? false;
    record(score, total);
    setFinished(true);
    if (score >= QUICK_TEST_PASS && !wasPassed) {
      awardXp(DSA_XP.quickTest);
      if (!reduce) setTimeout(() => burst(resultRef.current, true), 250);
    }
  };
  const restart = () => {
    setAnswers(QUICK_TEST.map(() => null));
    setI(0);
    setFinished(false);
    setStarted(true);
  };

  return (
    <Container className="max-w-2xl pt-8">
      <PageHeader
        tone="dsa"
        eyebrow="DSA track"
        title="Already know Python?"
        subtitle={`Answer ${total} quick questions. Get ${QUICK_TEST_PASS} right and every DSA step opens. The Python for DSA level stays there whenever you want it.`}
      />

      {best?.passed && !started && !finished && (
        <div className="glass mt-6 flex flex-wrap items-center gap-4 rounded-[var(--radius-card)] p-5">
          <DrawCheck size={34} className="text-success" />
          <p className="min-w-0 flex-1 text-sm text-ink-2">
            You've already passed (best: {best.score}/{total}). The DSA track is open.
          </p>
          <ButtonLink to="/dsa" variant="dsa" size="sm">
            Open the DSA map <Icon name="arrowRight" />
          </ButtonLink>
        </div>
      )}

      {!started && !finished ? (
        <motion.div initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass mt-6 rounded-[var(--radius-card)] p-6">
          <ul className="space-y-2 text-sm text-ink-2">
            <li className="flex gap-2">
              <Icon name="code" size={16} className="mt-0.5 text-dsa-2" /> Each question shows a little Python. Pick what it prints.
            </li>
            <li className="flex gap-2">
              <Icon name="clock" size={16} className="mt-0.5 text-dsa-2" /> No timer: take about five minutes.
            </li>
            <li className="flex gap-2">
              <Icon name="reset" size={16} className="mt-0.5 text-dsa-2" /> You can retake it as often as you like.
            </li>
          </ul>
          <Button variant="dsa" className="mt-6" onClick={() => setStarted(true)}>
            Start the quick test <Icon name="arrowRight" />
          </Button>
        </motion.div>
      ) : !finished ? (
        <div className="mt-6">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex flex-1 gap-1" aria-hidden="true">
              {QUICK_TEST.map((q, k) => (
                <span
                  key={k}
                  className={cn(
                    "h-1.5 flex-1 rounded-full transition-colors",
                    answers[k] === null ? (k === i ? "bg-dsa/40" : "bg-surface-2") : answers[k] === q.answer ? "bg-success" : "bg-danger",
                  )}
                />
              ))}
            </div>
            <span className="font-mono text-xs text-muted tabular-nums">
              {i + 1}/{total}
            </span>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={i}
              initial={reduce ? false : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, x: -24 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <QuestionCard
                q={QUICK_TEST[i]}
                index={i}
                chosen={answers[i]}
                onAnswer={(c) => {
                  setAnswers((a) => a.map((x, k) => (k === i ? c : x)));
                  setTimeout(() => nextRef.current?.focus(), 50);
                }}
              />
            </motion.div>
          </AnimatePresence>
          <div className="mt-4 flex justify-end">
            <Button ref={nextRef} variant="dsa" disabled={answers[i] === null} onClick={() => (i + 1 < total ? setI(i + 1) : finish())}>
              {i + 1 < total ? "Next question" : "See my result"} <Icon name="arrowRight" />
            </Button>
          </div>
        </div>
      ) : (
        <motion.div
          ref={resultRef}
          initial={reduce ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass mt-6 rounded-[var(--radius-card)] p-6 text-center sm:p-8"
          role="status"
        >
          <p className={cn("font-display text-5xl font-bold tabular-nums", passed ? "text-success" : "text-accent-ink")}>
            {score}/{total}
          </p>
          <p className="mt-3 font-display text-xl font-semibold">{passed ? "The DSA track is open!" : "Not quite yet"}</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-ink-2">
            {passed
              ? "Every step of the A2Z roadmap is unlocked. If a Python tool in a problem looks new, the Python for DSA level explains it."
              : `You need ${QUICK_TEST_PASS} to pass. The Python for DSA level covers exactly these tools. Or read the explanations and try again.`}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {passed ? (
              <ButtonLink to="/dsa" variant="dsa">
                Open the DSA map <Icon name="arrowRight" />
              </ButtonLink>
            ) : (
              <>
                <Button variant="dsa" onClick={restart}>
                  <Icon name="reset" size={15} /> Try again
                </Button>
                <ButtonLink to="/learn" variant="secondary">
                  Go to the Python track
                </ButtonLink>
              </>
            )}
          </div>
        </motion.div>
      )}
    </Container>
  );
}
