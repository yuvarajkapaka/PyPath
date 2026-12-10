import { motion, useReducedMotion, type Variants } from "motion/react";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { TiltCard } from "@/components/ui/TiltCard";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { TypingEditor } from "@/components/landing/TypingEditor";
import { ParallaxShapes, usePointerParallax } from "@/components/landing/ParallaxShapes";
import { CodeBlock } from "@/components/lesson/CodeBlock";
import { XpRing } from "@/components/game/XpRing";
import { StreakFlame } from "@/components/game/StreakFlame";
import { BadgeMedal } from "@/components/game/BadgeMedal";
import { BADGES } from "@/content/badges";
import { CHALLENGES } from "@/content/challenges";
import { LESSONS, LEVELS, getLesson, lessonsInLevel } from "@/content";
import { useProgress } from "@/store/progressStore";
import { currentLessonId } from "@/lib/unlock";
import { fadeUp, softSpring, staggerContainer } from "@/lib/motion";

const word: Variants = {
  hidden: { opacity: 0, y: 28, rotate: 2 },
  show: { opacity: 1, y: 0, rotate: 0, transition: { type: "spring", stiffness: 220, damping: 22 } },
};

const HEADLINE: { text: string; gradient?: boolean }[][] = [
  [{ text: "Learn" }, { text: "Python" }],
  [{ text: "one", gradient: true }, { text: "small", gradient: true }, { text: "step", gradient: true }],
  [{ text: "at" }, { text: "a" }, { text: "time." }],
];

export default function Landing() {
  const completed = useProgress((s) => s.completed);
  const xp = useProgress((s) => s.xp);
  const started = xp > 0 || Object.keys(completed).length > 0;
  const current = getLesson(currentLessonId(completed));
  const pointer = usePointerParallax();
  const reduce = useReducedMotion();

  return (
    <>
      {/* ---------------------------------------------------------------- hero */}
      <section
        className="relative -mt-px overflow-hidden"
        onPointerMove={pointer.onPointerMove}
        onPointerLeave={pointer.onPointerLeave}
      >
        <ParallaxShapes pointerX={pointer.x} pointerY={pointer.y} />
        <Container className="relative grid grid-cols-[minmax(0,1fr)] items-center gap-12 pt-14 pb-20 sm:pt-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-10 lg:pt-24 lg:pb-28">
          <motion.div initial="hidden" animate="show" variants={staggerContainer(0.1)}>
            <motion.p
              variants={fadeUp}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-ink-2"
            >
              <Icon name="sparkles" size={14} className="text-accent-ink" />
              Real Python, right in your browser
            </motion.p>
            <motion.h1
              variants={staggerContainer(0.07, 0.1)}
              className="text-[2.6rem] leading-[1.08] font-semibold sm:text-6xl lg:text-[4.1rem]"
              aria-label="Learn Python one small step at a time."
            >
              {HEADLINE.map((line, li) => (
                <span key={li} className="block" aria-hidden="true">
                  {line.map((w, wi) => (
                    <motion.span
                      key={wi}
                      variants={word}
                      className={`mr-[0.25em] inline-block ${w.gradient ? "text-gradient" : ""}`}
                      style={{ transformOrigin: "0% 100%" }}
                    >
                      {w.text}
                    </motion.span>
                  ))}
                </span>
              ))}
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-6 max-w-xl text-lg text-pretty text-muted">
              Short lessons in simple English with everyday examples: chai bills, cricket scores, train tickets. Then write
              real code, get friendly help when it breaks, and watch your skills grow.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
              {started && current ? (
                <ButtonLink to={`/lesson/${current.id}`} size="lg">
                  Continue: {current.title} <Icon name="arrowRight" />
                </ButtonLink>
              ) : (
                <ButtonLink to="/learn" size="lg">
                  Start learning free <Icon name="arrowRight" />
                </ButtonLink>
              )}
              <ButtonLink to="/playground" size="lg" variant="secondary">
                <Icon name="code" size={18} /> Open playground
              </ButtonLink>
            </motion.div>
            <motion.ul variants={fadeUp} className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
              {["No install, no sign-up", "Saves as you go", "Works on your phone"].map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5">
                  <Icon name="check" size={15} strokeWidth={3} className="text-success" /> {t}
                </li>
              ))}
            </motion.ul>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 40, rotateX: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            transition={{ ...softSpring, delay: 0.35 }}
            style={{ transformPerspective: 1200 }}
            className="relative"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-6 -z-10 rounded-[2rem] opacity-70 blur-2xl"
              style={{
                background:
                  "radial-gradient(60% 60% at 30% 30%, color-mix(in oklab, var(--primary) 45%, transparent), transparent), radial-gradient(50% 50% at 80% 80%, color-mix(in oklab, var(--accent) 25%, transparent), transparent)",
              }}
            />
            <TypingEditor />
          </motion.div>
        </Container>
      </section>

      {/* -------------------------------------------------------------- numbers */}
      <Container>
        <RevealGroup className="glass grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] sm:grid-cols-4">
          {[
            { n: LESSONS.length, label: "bite-sized lessons" },
            { n: LESSONS.length * 3, label: "checked exercises" },
            { n: CHALLENGES.length, label: "practice challenges" },
            { n: LEVELS.length, label: "levels, basics to DSA" },
          ].map((s) => (
            <RevealItem key={s.label} className="bg-surface p-5 text-center sm:p-6">
              <p className="font-display text-3xl font-bold text-ink sm:text-4xl">{s.n}</p>
              <p className="mt-1 text-sm text-muted">{s.label}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>

      {/* --------------------------------------------------------- how it works */}
      <Container className="mt-24">
        <SectionTitle eyebrow="How it works" title="Read a little. Try it. Get it checked." />
        <RevealGroup className="grid gap-4 md:grid-cols-3" stagger={0.1}>
          {STEPS.map((s, i) => (
            <RevealItem key={s.title}>
              <TiltCard className="flex h-full flex-col p-6">
                <div className="mb-4 flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-xl bg-primary/20 text-primary-2 ring-1 ring-primary-2/30">
                    <Icon name={s.icon} size={20} />
                  </span>
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                </div>
                <h3 className="text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                <div className="mt-5 flex-1 rounded-xl border border-line bg-code/60 p-3 font-mono text-[12.5px] leading-relaxed text-ink-2">
                  {s.demo}
                </div>
              </TiltCard>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>

      {/* ------------------------------------------------------ friendly errors */}
      <Container className="mt-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <SectionTitle
              eyebrow="Friendly errors"
              title="When code breaks, you'll know why."
              align="left"
              text="Python's error messages can feel scary. PyPath points at the exact line and explains the problem in plain words, with a tip to fix it."
            />
            <ul className="space-y-3 text-sm text-ink-2">
              {[
                "The line with the problem is highlighted in the editor",
                "Every error type explained simply, like a friend would",
                "Stuck in a loop? Code stops after 5 seconds, with a hint",
              ].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <Icon name="check" size={16} strokeWidth={3} className="mt-0.5 shrink-0 text-success" /> {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="space-y-3">
            <CodeBlock code={'menu = {"chai": 15, "samosa": 20}\nprint("Coffee costs", menu["coffee"])'} label="your code" />
            <div className="relative overflow-hidden rounded-2xl border border-danger/30 bg-danger/[0.07] p-4">
              <span className="absolute inset-y-0 left-0 w-1 bg-danger/70" aria-hidden="true" />
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="grid size-7 place-items-center rounded-lg bg-danger/15 text-danger">
                  <Icon name="bug" size={16} />
                </span>
                <span className="font-mono text-sm font-semibold text-danger">KeyError</span>
                <span className="rounded-md border border-danger/25 px-1.5 py-0.5 font-mono text-xs text-ink-2">line 2</span>
              </div>
              <p className="mb-2 font-mono text-[13px] text-ink">'coffee'</p>
              <p className="text-sm leading-relaxed text-ink-2">
                That key isn't in the dictionary. Check the spelling and capital letters, or use{" "}
                <code className="inline-code">.get(key, default)</code> to be safe.
              </p>
            </div>
          </Reveal>
        </div>
      </Container>

      {/* --------------------------------------------------------- the path */}
      <Container className="mt-24">
        <SectionTitle eyebrow="The path" title="From your first print() to async code." />
        <RevealGroup className="grid gap-4 md:grid-cols-3" stagger={0.1}>
          {LEVELS.map((l) => {
            const lessons = lessonsInLevel(l.id);
            const project = lessons.find((x) => x.kind === "project");
            return (
              <RevealItem key={l.id}>
                <TiltCard spot={l.color} className="flex h-full flex-col p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <span
                      className="grid size-11 place-items-center rounded-xl font-display text-lg font-bold text-[#0b1220]"
                      style={{ background: l.color }}
                    >
                      {l.id}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold">{l.name}</h3>
                      <p className="text-xs text-muted">{lessons.length} lessons</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted">{l.tagline}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {lessons
                      .filter((x) => x.kind !== "project")
                      .slice(0, 6)
                      .map((x) => (
                        <li key={x.id} className="rounded-full border border-line bg-surface-2 px-2.5 py-1 text-xs text-ink-2">
                          {x.title}
                        </li>
                      ))}
                    <li className="px-1 py-1 text-xs text-muted">+ more</li>
                  </ul>
                  {project && (
                    <p className="mt-auto flex items-start gap-2 border-t border-line pt-4 text-sm text-ink-2">
                      <Icon name="sparkles" size={15} className="mt-0.5 shrink-0 text-accent-ink" />
                      <span>
                        Ends with a project: <b className="text-ink">{project.title.replace(/^(mini )?project:\s*/i, "")}</b>
                      </span>
                    </p>
                  )}
                </TiltCard>
              </RevealItem>
            );
          })}
        </RevealGroup>
        <Reveal className="mt-8 text-center">
          <ButtonLink to="/learn" variant="secondary" size="lg">
            <Icon name="map" size={18} /> See the whole map
          </ButtonLink>
        </Reveal>
      </Container>

      {/* ------------------------------------------------------- motivation */}
      <Container className="mt-24">
        <Reveal>
          <div className="glass grid items-center gap-8 overflow-hidden rounded-[1.6rem] p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr]">
            <SectionTitle
              eyebrow="Stay motivated"
              title="XP, streaks and badges keep you coming back."
              align="left"
              text="Earn XP for every exercise, keep a daily streak alive, and unlock badges like Loop Master and Bug Squasher. Your progress saves in this browser automatically."
            />
            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
              <XpRing progress={0.68} size={112} stroke={10} label="Example XP ring at level 4">
                <div className="leading-none">
                  <p className="text-[10px] font-semibold tracking-widest text-muted uppercase">Level</p>
                  <p className="font-display text-3xl font-bold">4</p>
                </div>
              </XpRing>
              <div className="flex flex-col items-center gap-1">
                <StreakFlame active size={56} />
                <p className="font-display text-lg font-bold">7 days</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {["first-run", "loop-master", "bug-squasher", "oop-architect"].map((id) => {
                  const b = BADGES.find((x) => x.id === id)!;
                  return (
                    <motion.div key={id} whileHover={reduce ? undefined : { rotate: -8, scale: 1.08 }} transition={softSpring} title={b.name}>
                      <BadgeMedal badge={b} earned size={54} />
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>

      {/* --------------------------------------------------------------- CTA */}
      <Container className="mt-24 mb-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.6rem] border border-primary-2/30 p-8 text-center sm:p-14">
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10"
              style={{
                background:
                  "radial-gradient(70% 90% at 50% 0%, color-mix(in oklab, var(--primary) 35%, transparent), transparent), radial-gradient(40% 60% at 90% 100%, color-mix(in oklab, var(--accent) 16%, transparent), transparent)",
              }}
            />
            <h2 className="text-3xl font-semibold text-balance sm:text-4xl">Ready to write your first line of Python?</h2>
            <p className="mx-auto mt-3 max-w-lg text-muted">Lesson 1 takes about 10 minutes. All you need is this tab.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <ButtonLink to={started && current ? `/lesson/${current.id}` : "/learn"} size="lg" variant="accent">
                {started ? "Continue learning" : "Start lesson 1"} <Icon name="arrowRight" />
              </ButtonLink>
              <ButtonLink to="/practice" size="lg" variant="secondary">
                Browse challenges
              </ButtonLink>
            </div>
          </div>
        </Reveal>
        <p className="mt-10 text-center text-xs text-muted">
          PyPath runs Python with Pyodide, entirely in your browser. Nothing you write leaves your device.
        </p>
      </Container>
    </>
  );
}

const STEPS: { icon: IconName; title: string; text: string; demo: React.ReactNode }[] = [
  {
    icon: "book",
    title: "Read the idea",
    text: "Each lesson starts with one simple idea in plain English, with examples from everyday life.",
    demo: (
      <>
        <span className="tok-comment"># A variable is a labelled box</span>
        <br />
        chai_price = <span className="tok-number">15</span>
      </>
    ),
  },
  {
    icon: "play",
    title: "Try it live",
    text: "Change the example and run it, or press Visualize to watch it run line by line, with every variable shown as a box.",
    demo: (
      <>
        <span className="tok-builtin">print</span>(chai_price * <span className="tok-number">3</span>)
        <br />
        <span className="text-success">→ 45</span>
      </>
    ),
  },
  {
    icon: "target",
    title: "Practise with checks",
    text: "Three exercises per lesson, checked by hidden tests. Hints unlock one at a time if you get stuck.",
    demo: (
      <>
        <span className="text-success">✓</span> total is 45
        <br />
        <span className="text-success">✓</span> uses a variable
        <br />
        <span className="text-accent-ink">+15 XP</span>
      </>
    ),
  },
];

function SectionTitle({
  eyebrow,
  title,
  text,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  text?: string;
  align?: "center" | "left";
}) {
  return (
    <Reveal className={align === "center" ? "mx-auto mb-10 max-w-2xl text-center" : "mb-6"}>
      <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-accent-ink uppercase">{eyebrow}</p>
      <h2 className="text-3xl font-semibold text-balance sm:text-4xl">{title}</h2>
      {text && <p className="mt-3 text-base text-pretty text-muted sm:text-lg">{text}</p>}
    </Reveal>
  );
}
