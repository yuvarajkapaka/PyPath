import { Link, useLocation, useParams } from "react-router";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { ExerciseCard } from "@/components/lesson/ExerciseCard";
import { ExerciseWorkbench } from "@/components/lesson/ExerciseWorkbench";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { CHALLENGES, getChallenge } from "@/content/challenges";
import { LEVELS } from "@/content";
import { XP, useProgress } from "@/store/progressStore";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { fadeUp, staggerContainer } from "@/lib/motion";
import NotFound from "./NotFound";

export default function ChallengePage() {
  const { challengeId } = useParams();
  const challenge = getChallenge(challengeId);
  const location = useLocation();
  const desktop = useMediaQuery("(min-width: 1024px)");
  const solved = useProgress((s) => (challenge ? !!s.exercises[challenge.id]?.solved : false));

  if (!challenge) return <NotFound />;

  const backSearch = (location.state as { search?: string } | null)?.search ?? "";
  const i = CHALLENGES.findIndex((c) => c.id === challenge.id);
  const prev = CHALLENGES[i - 1];
  const next = CHALLENGES[i + 1];
  const lvl = LEVELS.find((l) => l.id === challenge.level)!;

  const workbench = <ExerciseWorkbench key={challenge.id} exercise={challenge} challenge maxLines={desktop ? 24 : 16} />;

  return (
    <Container wide className="pt-6 sm:pt-8">
      <motion.div initial="hidden" animate="show" variants={staggerContainer(0.06)}>
        <motion.div variants={fadeUp} className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
          <Link
            to={`/practice${backSearch}`}
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 font-medium text-muted transition-colors hover:bg-surface-2 hover:text-ink"
          >
            <Icon name="arrowLeft" size={15} /> Practice arena
          </Link>
          <span className="text-line-2" aria-hidden="true">
            /
          </span>
          <span className="inline-flex items-center gap-1.5 text-muted">
            <span className="size-2 rounded-full" style={{ background: lvl.color }} aria-hidden="true" />
            {lvl.name} · {challenge.topic}
          </span>
          {!solved && (
            <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[11px] font-semibold text-ink-2">
              +{XP.challenge[challenge.difficulty]} XP
            </span>
          )}
          <span className="ml-auto text-xs text-muted">
            Challenge {i + 1} of {CHALLENGES.length}
          </span>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start">
          <motion.div variants={fadeUp} className="space-y-5">
            <ExerciseCard
              exercise={challenge}
              index={-1}
              active
              inline={!desktop}
              onOpen={() => {}}
              headingAs="h1"
              hideOpen={desktop}
            >
              {!desktop && workbench}
            </ExerciseCard>

            <nav aria-label="More challenges" className="flex flex-wrap items-center justify-between gap-3">
              {prev ? (
                <ButtonLink to={`/practice/${prev.id}`} state={{ search: backSearch }} variant="ghost" size="sm">
                  <Icon name="arrowLeft" size={14} /> {prev.title}
                </ButtonLink>
              ) : (
                <span />
              )}
              {next && (
                <ButtonLink to={`/practice/${next.id}`} state={{ search: backSearch }} variant={solved ? "primary" : "secondary"} size="sm">
                  Next: {next.title} <Icon name="arrowRight" size={14} />
                </ButtonLink>
              )}
            </nav>
          </motion.div>

          {desktop && (
            <motion.aside variants={fadeUp} className="sticky top-20" aria-label="Code editor">
              {workbench}
            </motion.aside>
          )}
        </div>
      </motion.div>
    </Container>
  );
}
