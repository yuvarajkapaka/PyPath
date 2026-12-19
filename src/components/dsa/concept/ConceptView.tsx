import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { Paragraphs, Rich } from "@/components/lesson/RichText";
import { CodeBlock } from "@/components/lesson/CodeBlock";
import { QuestionCard } from "@/components/lesson/Quiz";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { DrawCheck } from "@/components/ui/DrawCheck";
import type { ConceptContent } from "@/data/dsa/content-types";
import type { DsaItem } from "@/data/dsa/types";
import { useDsa } from "@/store/dsaStore";
import { useProgress } from "@/store/progressStore";
import { celebrateStepIfCleared, xpFor } from "@/lib/dsa";
import { burst } from "@/lib/confetti";
import { ExternalLinks, ItemHeader, PrevNext } from "@/components/dsa/problem/ItemHeader";
import { FramesVisual } from "./FramesVisual";
import { SceneVisual } from "@/components/visual/SceneVisual";
import { TalkPlayer } from "@/components/talk/TalkPlayer";
import { Link } from "react-router";
import { ButtonLink } from "@/components/ui/Button";
import { DifficultyPill, StatusIcon } from "@/components/dsa/bits";
import { getDsaItem, DSA_STEPS } from "@/data/dsa";
import type { PrimerGuide } from "@/data/dsa/content-types";
import { statusOf } from "@/store/dsaStore";

function Block({ title, icon, children, delay = 0 }: { title: string; icon: Parameters<typeof Icon>[0]["name"]; children: React.ReactNode; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.section
      initial={reduce ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] }}
      className="mt-10"
    >
      <h2 className="flex items-center gap-2.5 font-display text-xl font-semibold">
        <span className="grid size-8 place-items-center rounded-lg bg-dsa/15 text-dsa-2">
          <Icon name={icon} size={16} />
        </span>
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </motion.section>
  );
}

/** A concept lesson: real-world story → idea → animated visual → key points → mistakes → template → quiz. */
export function ConceptView({ item, content, primer }: { item: DsaItem; content: ConceptContent; primer?: boolean }) {
  const done = useDsa((s) => !!s.items[item.id]?.solvedAt);
  const completeConcept = useDsa((s) => s.completeConcept);
  const awardXp = useProgress((s) => s.awardXp);
  const reduce = useReducedMotion();
  const [answers, setAnswers] = useState<(number | null)[]>(() => content.quiz.map(() => null));
  const [narrate, setNarrate] = useState(0);
  const talk = useMemo(() => [...content.story.text, ...content.idea], [content]);
  const resultRef = useRef<HTMLDivElement>(null);
  const answered = answers.every((a) => a !== null);
  const score = answers.filter((a, i) => a === content.quiz[i].answer).length;
  const perfect = answered && score === content.quiz.length;

  const answer = (qi: number, choice: number) => {
    const next = answers.map((a, i) => (i === qi ? choice : a));
    setAnswers(next);
    if (next.every((a, i) => a === content.quiz[i].answer)) {
      const first = completeConcept(item.id);
      if (first && !primer) {
        awardXp(xpFor(item));
        celebrateStepIfCleared(item.step);
      }
      if (!reduce) setTimeout(() => burst(resultRef.current, first), 200);
    }
  };

  return (
    <Container className="max-w-3xl pt-6">
      {primer ? <PrimerHeader item={item} /> : <ItemHeader item={item} />}

      <div className="mt-8">
        <TalkPlayer talk={talk} tone="dsa" onWatch={content.visual?.kind === "scene" ? () => setNarrate((n) => n + 1) : undefined} />
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.05 }}
        className="glass mt-5 rounded-[var(--radius-card)] border-dsa/25 p-5 sm:p-6"
      >
        <p className="flex items-center gap-2 text-xs font-semibold tracking-wider text-dsa-2 uppercase">
          <Icon name="sparkles" size={14} /> Picture this: {content.story.title}
        </p>
        <Paragraphs items={content.story.text} className="mt-3 space-y-3 text-[16px] leading-relaxed text-ink" />
      </motion.div>

      <Block title="The idea" icon="bulb">
        <Paragraphs items={content.idea} className="space-y-3 text-[15px] leading-relaxed text-ink-2" />
      </Block>

      {content.visual && (
        <Block title="See it happen" icon="eye">
          {content.visual.kind === "scene" ? <SceneVisual visual={content.visual} tone="dsa" narrate={narrate} /> : <FramesVisual visual={content.visual} />}
        </Block>
      )}

      <Block title="Key points" icon="check">
        <ul className="space-y-2.5">
          {content.keyPoints.map((k, i) => (
            <li key={i} className="flex gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-[15px] text-ink-2">
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-dsa/15 font-mono text-[11px] font-semibold text-dsa-2">{i + 1}</span>
              <span>
                <Rich text={k} />
              </span>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Common mistakes" icon="bug">
        <div className="grid gap-3 sm:grid-cols-2">
          {content.mistakes.map((m, i) => (
            <div key={i} className="rounded-xl border border-danger/25 bg-danger/5 p-4">
              <p className="font-semibold text-ink">{m.title}</p>
              <p className="mt-1 text-sm text-ink-2">
                <Rich text={m.text} />
              </p>
            </div>
          ))}
        </div>
      </Block>

      <Block title={`Pattern: ${content.template.title}`} icon="code">
        <CodeBlock code={content.template.code} />
        {content.template.note && (
          <p className="mt-3 text-sm text-muted">
            <Rich text={content.template.note} />
          </p>
        )}
      </Block>

      {content.guide && <GuideBlock guide={content.guide} />}

      <Block title="Check yourself" icon="sparkles">
        <div className="space-y-4">
          {content.quiz.map((q, qi) => (
            <QuestionCard key={qi} q={q} index={qi} chosen={answers[qi]} onAnswer={(c) => answer(qi, c)} />
          ))}
        </div>
        <div ref={resultRef} className="mt-4">
          <AnimatePresence>
            {(answered || done) && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-surface p-4"
              >
                {perfect || done ? <DrawCheck size={34} className="text-success" /> : <span className="font-display text-lg font-bold text-accent-ink">{score}/3</span>}
                <p className="min-w-0 flex-1 text-sm">
                  {perfect || done ? (
                    <>
                      <span className="font-semibold text-ink">Concept learned.</span>{" "}
                      <span className="text-muted">{primer ? "You're ready for the problems." : "It now counts as done on your roadmap."}</span>
                    </>
                  ) : (
                    <span className="text-ink-2">Get all three right to mark this concept as learned. Read the explanations, then try again.</span>
                  )}
                </p>
                {answered && !perfect && (
                  <Button size="sm" variant="secondary" onClick={() => setAnswers(content.quiz.map(() => null))}>
                    <Icon name="reset" size={14} /> Try again
                  </Button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Block>

      {primer ? (
        <PrimerFooter item={item} guide={content.guide} />
      ) : (
        <>
          <ExternalLinks item={item} className="mt-10 border-t border-line pt-6" intro />
          <PrevNext item={item} />
        </>
      )}
    </Container>
  );
}

function PrimerHeader({ item }: { item: DsaItem }) {
  const step = DSA_STEPS[item.step - 1];
  return (
    <header>
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
        <Link to="/dsa" className="hover:text-ink">
          DSA metro
        </Link>
        <Icon name="chevronRight" size={13} />
        <Link to={`/dsa/step/${step.slug}`} className="hover:text-ink">
          Step {step.n}: {step.title}
        </Link>
      </nav>
      <p className="mt-5 font-mono text-xs font-semibold tracking-wider text-dsa-2 uppercase">Step primer · start here</p>
      <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{item.title}</h1>
      <p className="mt-2 text-ink-2">Everything you need before the problems: the ideas, a template, and how each problem in this step is solved.</p>
    </header>
  );
}

/** "Problems in this step": each problem with the technique it needs and its key trick. */
function GuideBlock({ guide }: { guide: PrimerGuide }) {
  const items = useDsa((s) => s.items);
  return (
    <Block title="The problems in this step" icon="route">
      {guide.intro && (
        <p className="mb-4 text-[15px] leading-relaxed text-ink-2">
          <Rich text={guide.intro} />
        </p>
      )}
      <div className="space-y-6">
        {guide.groups.map((g) => (
          <section key={g.technique}>
            <h3 className="font-display text-base font-semibold text-ink">{g.technique}</h3>
            {g.text && (
              <p className="mt-1 text-sm text-ink-2">
                <Rich text={g.text} />
              </p>
            )}
            <ul className="mt-3 space-y-2">
              {g.problems.map(({ id, tip }) => {
                const it = getDsaItem(id);
                if (!it) return null;
                return (
                  <li key={id} className="rounded-xl border border-line bg-surface px-4 py-3">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                      <StatusIcon status={statusOf(items[id])} size={18} />
                      <Link to={`/dsa/p/${id}`} className="font-medium text-ink hover:text-dsa-2 hover:underline">
                        {it.title}
                      </Link>
                      <DifficultyPill difficulty={it.difficulty} />
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-2">
                      <Rich text={tip} />
                    </p>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </Block>
  );
}

function PrimerFooter({ item, guide }: { item: DsaItem; guide?: PrimerGuide }) {
  const items = useDsa((s) => s.items);
  const ids = guide?.groups.flatMap((g) => g.problems.map((p) => p.id)) ?? [];
  const first = ids.find((id) => statusOf(items[id]) !== "solved") ?? ids[0];
  const step = DSA_STEPS[item.step - 1];
  return (
    <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-line pt-6">
      {first && (
        <ButtonLink to={`/dsa/p/${first}`} variant="dsa" className="max-w-full">
          <span className="min-w-0 truncate">Start practising: {getDsaItem(first)?.title}</span> <Icon name="arrowRight" className="shrink-0" />
        </ButtonLink>
      )}
      <ButtonLink to={`/dsa/step/${step.slug}`} variant="secondary">
        All of Step {step.n}
      </ButtonLink>
    </div>
  );
}
