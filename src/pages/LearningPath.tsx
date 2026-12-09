import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { SkillMap } from "@/components/map/SkillMap";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { LESSONS, getLesson } from "@/content";
import { useProgress } from "@/store/progressStore";
import { currentLessonId } from "@/lib/unlock";
import { TrackSwitch } from "@/components/dsa/TrackSwitch";
import { dsaGate } from "@/lib/dsaGate";
import { useDsa } from "@/store/dsaStore";
import { ReviewCard } from "@/components/review/ReviewCard";

export default function LearningPath() {
  const completed = useProgress((s) => s.completed);
  const doneCount = LESSONS.filter((l) => completed[l.id]).length;
  const current = getLesson(currentLessonId(completed));
  const allDone = doneCount === LESSONS.length;
  const quickTest = useDsa((s) => s.quickTest?.passed ?? false);
  const gate = dsaGate(completed, quickTest);

  return (
    <Container className="max-w-3xl pt-10">
      <div className="mb-6">
        <TrackSwitch value="python" dsaLocked={!gate.unlocked} />
      </div>
      <PageHeader
        eyebrow="Your journey"
        title="The learning path"
        subtitle="From your first print() to decorators and async. Each stop unlocks the next one."
      >
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {current && !allDone && (
            <ButtonLink to={`/lesson/${current.id}`} size="lg">
              {doneCount === 0 ? "Start" : "Continue"}: {current.title} <Icon name="arrowRight" />
            </ButtonLink>
          )}
          <span className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-sm text-ink-2">
            <Icon name="check" size={15} className="text-success" strokeWidth={3} />
            {doneCount} of {LESSONS.length} stops complete
          </span>
        </div>
      </PageHeader>
      <ReviewCard className="mb-8" />
      <SkillMap />
    </Container>
  );
}
