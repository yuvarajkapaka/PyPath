import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { motion, useScroll, useSpring } from "motion/react";
import { getLesson, lessonsInLevel, levelInfo, nextLesson, prevLesson, LESSONS, useLessonContent } from "@/content";
import type { Lesson, LessonMeta } from "@/content/types";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/lesson/Section";
import { IdeaBlock, KeyPointsBlock } from "@/components/lesson/IdeaAndPoints";
import { PredictOutput } from "@/components/lesson/PredictOutput";
import { ExerciseCard } from "@/components/lesson/ExerciseCard";
import { ExerciseWorkbench } from "@/components/lesson/ExerciseWorkbench";
import { Quiz } from "@/components/lesson/Quiz";
import { LessonWorkspace, type ActiveItem } from "@/components/lesson/LessonWorkspace";
import { Paragraphs, Rich } from "@/components/lesson/RichText";
import { Workbench } from "@/components/editor/Workbench";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink, Button } from "@/components/ui/Button";
import { DrawCheck } from "@/components/ui/DrawCheck";
import { Spinner } from "@/components/ui/Spinner";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useProgress } from "@/store/progressStore";
import { currentLessonId, isUnlocked, unlockRequirement } from "@/lib/unlock";
import { fadeUp, staggerContainer, softSpring } from "@/lib/motion";
import { cn } from "@/lib/cn";
import { useFlightLanding } from "@/hooks/useFlightLanding";
import NotFound from "./NotFound";

export default function LessonPage() {
  const { lessonId } = useParams();
  const lesson = getLesson(lessonId);
  const completed = useProgress((s) => s.completed);
  if (!lesson) return <NotFound />;
  if (!isUnlocked(lesson.id, completed)) return <LockedLesson lesson={lesson} />;
  return <LessonContent key={lesson.id} meta={lesson} />;
}

/** Lesson content loads on demand (preloaded when idle, so this is usually instant). */
function LessonContent({ meta }: { meta: LessonMeta }) {
  const lesson = useLessonContent(meta.id);
  if (!lesson) {
    return (
      <Container className="grid min-h-[60vh] place-items-center">
        <p role="status" className="inline-flex items-center gap-2 text-sm text-muted">
          <Spinner size={18} className="text-primary-2" /> Opening "{meta.title}"…
        </p>
      </Container>
    );
  }
  return <LessonView lesson={lesson} />;
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, background: "linear-gradient(90deg, var(--primary), var(--primary-2), var(--accent))" }}
      className="fixed inset-x-0 top-16 z-30 h-[3px] origin-left"
    />
  );
}

function LessonView({ lesson }: { lesson: Lesson }) {
  const wide = useMediaQuery("(min-width: 1024px)");
  const [active, setActive] = useState<ActiveItem>("example");
  const [exampleCode, setExampleCode] = useState(lesson.example.code);
  const visitLesson = useProgress((s) => s.visitLesson);
  const exState = useProgress((s) => s.exercises);
  const isDone = useProgress((s) => !!s.completed[lesson.id]);
  const ids = lesson.exercises.map((e) => e.id);

  useEffect(() => visitLesson(lesson.id), [lesson.id, visitLesson]);

  const level = levelInfo(lesson.level);
  const glyphRef = useFlightLanding(`lesson-${lesson.id}`);
  const inLevel = lessonsInLevel(lesson.level);
  const position = inLevel.findIndex((l) => l.id === lesson.id) + 1;
  const solvedCount = ids.filter((id) => exState[id]?.solved).length;

  const exampleWorkbench = (
    <Workbench
      initialCode={lesson.example.code}
      code={exampleCode}
      onCodeChange={setExampleCode}
      initialStdin={lesson.example.stdin ?? ""}
      showInput={lesson.example.stdin ? true : "auto"}
      fileName="example.py"
      trackKey={`${lesson.id}-example`}
    />
  );

  return (
    <>
      <ScrollProgress />
      <Container wide className="pt-6 sm:pt-8">
        {/* ---------- header ---------- */}
        <motion.header initial="hidden" animate="show" variants={staggerContainer(0.06)} className="mb-8 sm:mb-10">
          <motion.div variants={fadeUp}>
            <Link to="/learn" className="mb-5 inline-flex items-center gap-1.5 rounded-md text-sm text-muted hover:text-ink">
              <Icon name="arrowLeft" size={15} /> Learning path
            </Link>
          </motion.div>
          <div className="flex items-start gap-4 sm:gap-5">
            <div
              ref={glyphRef}
              className={cn(
                "grid size-16 shrink-0 place-items-center rounded-2xl border font-mono text-sm font-bold sm:size-20 sm:text-base",
                lesson.kind === "project" ? "border-accent/50 bg-accent/15 text-accent-ink" : "border-primary-2/40 bg-primary/20 text-ink",
              )}
              style={{ boxShadow: `inset 0 -2px 0 color-mix(in oklab, ${level.color} 35%, transparent)` }}
            >
              <span className="px-1 text-center leading-tight">{lesson.glyph}</span>
            </div>
            <div className="min-w-0">
              <motion.p variants={fadeUp} className="mb-1 text-xs font-semibold tracking-[0.14em] uppercase" style={{ color: level.color }}>
                Level {lesson.level} · {level.name} · {lesson.kind === "project" ? "Mini project" : `Lesson ${position} of ${inLevel.length}`}
              </motion.p>
              <motion.h1 variants={fadeUp} className="text-3xl font-semibold text-balance sm:text-4xl lg:text-5xl">
                {lesson.title}
              </motion.h1>
              <motion.p variants={fadeUp} className="mt-2 text-base text-muted sm:text-lg">
                {lesson.summary}
              </motion.p>
              <motion.div variants={fadeUp} className="mt-4 flex flex-wrap items-center gap-2 text-sm">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-ink-2">
                  <Icon name="book" size={14} /> {lesson.minutes} min
                </span>
                <span className="rounded-full border border-line bg-surface px-3 py-1 text-ink-2">{lesson.topic}</span>
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-ink-2">
                  Practice
                  <span className="flex gap-1">
                    {ids.map((id) => (
                      <motion.span
                        key={id}
                        layout
                        className={cn("size-2 rounded-full", exState[id]?.solved ? "bg-success" : "bg-line-2")}
                      />
                    ))}
                  </span>
                  {solvedCount}/3
                </span>
                {isDone && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-success/30 bg-success/10 px-3 py-1 font-medium text-success">
                    <Icon name="check" size={14} strokeWidth={3} /> Completed
                  </span>
                )}
              </motion.div>
            </div>
          </div>
        </motion.header>

        {/* ---------- body ---------- */}
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-8 xl:gap-12">
          <div className="min-w-0 space-y-14">
            <Section id="idea" step={1} title="The idea" icon="bulb">
              <IdeaBlock lesson={lesson} />
            </Section>

            <Section id="see-it-work" step={2} title="See it work" icon="play">
              <p className="mb-4 leading-relaxed text-ink-2">
                <Rich text={lesson.example.intro} />
              </p>
              {wide ? (
                <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-dashed border-line-2 p-4 text-sm text-ink-2">
                  <Icon name="code" size={18} className="text-primary-2" />
                  <span className="flex-1">The example is ready in the editor on the right. Edit it and press Run.</span>
                  {active !== "example" && (
                    <Button size="sm" variant="secondary" onClick={() => setActive("example")}>
                      Show it
                    </Button>
                  )}
                </div>
              ) : (
                exampleWorkbench
              )}
              {lesson.example.tryThis && (
                <div className="mt-4 rounded-2xl border border-line bg-surface p-4">
                  <p className="mb-2 text-sm font-semibold text-ink">Try this</p>
                  <ul className="space-y-1.5 text-sm text-ink-2">
                    {lesson.example.tryThis.map((t, i) => (
                      <li key={i} className="flex gap-2">
                        <Icon name="sparkles" size={14} className="mt-0.5 shrink-0 text-accent-ink" />
                        <span>
                          <Rich text={t} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Section>

            <Section id="key-points" step={3} title="Key points" icon="star">
              <KeyPointsBlock lesson={lesson} />
            </Section>

            <Section id="predict" step={4} title="Predict the output" icon="eye">
              <PredictOutput lesson={lesson} />
            </Section>

            <Section id="practice" step={5} title={lesson.kind === "project" ? "Build it" : "Practice"} icon="target">
              <p className="mb-4 text-sm text-muted">
                Solve all three to complete the lesson{lesson.kind === "project" ? "" : " and unlock the next one"}. Hints unlock one
                at a time. The solution unlocks after two tries.
              </p>
              <div className="space-y-4">
                {lesson.exercises.map((ex, i) => (
                  <ExerciseCard
                    key={ex.id}
                    exercise={ex}
                    index={i}
                    active={active === i}
                    inline={!wide}
                    onOpen={() => setActive(i as ActiveItem)}
                  >
                    {!wide && active === i && (
                      <ExerciseWorkbench exercise={ex} lessonId={lesson.id} lessonExerciseIds={ids} />
                    )}
                  </ExerciseCard>
                ))}
              </div>
            </Section>

            <Section id="quiz" step={6} title="Quick quiz" icon="sparkles">
              <Quiz lessonId={lesson.id} questions={lesson.quiz} />
            </Section>

            <LessonFooter lesson={lesson} done={isDone} />
          </div>

          {wide && (
            <aside aria-label="Code editor" className="min-w-0">
              <div className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto pb-4" style={{ scrollbarGutter: "stable" }}>
                <LessonWorkspace
                  lesson={lesson}
                  active={active}
                  setActive={setActive}
                  exampleCode={exampleCode}
                  setExampleCode={setExampleCode}
                />
              </div>
            </aside>
          )}
        </div>
      </Container>
    </>
  );
}

function LessonFooter({ lesson, done }: { lesson: Lesson; done: boolean }) {
  const prev = prevLesson(lesson.id);
  const next = nextLesson(lesson.id);
  return (
    <div className="space-y-4 border-t border-line pt-8">
      {done && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 rounded-2xl border border-success/30 bg-success/[0.07] p-4"
        >
          <DrawCheck size={36} className="shrink-0 text-success" />
          <div>
            <p className="font-display font-semibold text-success">Lesson complete!</p>
            <p className="text-sm text-ink-2">{next ? `"${next.title}" is unlocked.` : "You've finished every lesson. Amazing!"}</p>
          </div>
        </motion.div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {prev ? (
          <ButtonLink to={`/lesson/${prev.id}`} variant="ghost">
            <Icon name="arrowLeft" size={16} /> {prev.title}
          </ButtonLink>
        ) : (
          <span />
        )}
        {next &&
          (done ? (
            <ButtonLink to={`/lesson/${next.id}`}>
              Next: {next.title} <Icon name="arrowRight" size={16} />
            </ButtonLink>
          ) : (
            <span className="inline-flex items-center gap-2 text-sm text-muted">
              <Icon name="lock" size={15} /> Solve all 3 exercises to unlock "{next.title}"
            </span>
          ))}
      </div>
    </div>
  );
}

function LockedLesson({ lesson }: { lesson: LessonMeta }) {
  const completed = useProgress((s) => s.completed);
  const current = LESSONS.find((l) => l.id === currentLessonId(completed));
  return (
    <Container className="grid min-h-[60vh] place-items-center text-center">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={softSpring} className="max-w-md">
        <div className="mx-auto mb-5 grid size-16 place-items-center rounded-2xl border border-line bg-surface-2 text-muted">
          <Icon name="lock" size={28} />
        </div>
        <h1 className="text-2xl font-semibold sm:text-3xl">"{lesson.title}" is locked</h1>
        <Paragraphs
          className="mt-2 text-muted"
          items={[`${unlockRequirement(lesson.id)} to unlock it. Each lesson builds on what came before.`]}
        />
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {current && <ButtonLink to={`/lesson/${current.id}`}>Continue: {current.title}</ButtonLink>}
          <ButtonLink to="/learn" variant="secondary">
            See the map
          </ButtonLink>
        </div>
      </motion.div>
    </Container>
  );
}
