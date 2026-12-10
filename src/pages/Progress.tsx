import { ReviewCard } from "@/components/review/ReviewCard";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { XpRing } from "@/components/game/XpRing";
import { StreakFlame } from "@/components/game/StreakFlame";
import { BadgeMedal } from "@/components/game/BadgeMedal";
import { TiltCard } from "@/components/ui/TiltCard";
import { CountUp } from "@/components/ui/CountUp";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { BADGES, challengesSolved, type Badge } from "@/content/badges";
import { CHALLENGES } from "@/content/challenges";
import { LESSONS, LEVELS, getLesson, lessonsInLevel } from "@/content";
import type { LevelId } from "@/content/types";
import { XP, dayKey, levelInfo, liveStreak, useProgress } from "@/store/progressStore";
import { currentLessonId, isUnlocked } from "@/lib/unlock";
import { describeBackup, downloadBackup, hasSavedData, parseBackup, restoreBackup } from "@/lib/backup";
import { softSpring } from "@/lib/motion";
import { cn } from "@/lib/cn";

export default function Progress() {
  const completed = useProgress((s) => s.completed);
  const badges = useProgress((s) => s.badges);
  const seen = useProgress((s) => s.seenUnlocks);
  const markSeen = useProgress((s) => s.markUnlocksSeen);
  const doneCount = LESSONS.filter((l) => completed[l.id]).length;

  // Badges earned since the last visit flip in as they scroll into view.
  const [fresh] = useState(() => new Set(BADGES.filter((b) => badges[b.id] && !seen.includes(`badge:${b.id}`)).map((b) => b.id)));
  useEffect(() => {
    const ids = Object.keys(badges).map((id) => `badge:${id}`);
    if (ids.length) markSeen(ids);
  }, [badges, markSeen]);

  const earnedCount = BADGES.filter((b) => badges[b.id]).length;

  return (
    <Container className="pt-10">
      <PageHeader
        eyebrow="Your progress"
        title="Look how far you've come"
        subtitle={
          doneCount === 0
            ? "Everything you learn shows up here: XP, your daily streak, badges and where to pick up next."
            : `${doneCount} of ${LESSONS.length} lessons done. Here's everything you've earned so far.`
        }
      />

      <RevealGroup className="grid gap-4 lg:grid-cols-3">
        <RevealItem>
          <XpCard />
        </RevealItem>
        <RevealItem>
          <StreakCard />
        </RevealItem>
        <RevealItem>
          <ContinueCard />
        </RevealItem>
      </RevealGroup>

      <ReviewCard className="mt-4" />

      <Section title="Levels" icon="map" className="mt-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LEVELS.map((l, i) => (
            <LevelCard key={l.id} levelId={l.id} index={i} />
          ))}
        </div>
      </Section>

      <Section title="Badges" icon="trophy" className="mt-12" aside={`${earnedCount} of ${BADGES.length} earned`}>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {BADGES.map((b) => (
            <BadgeCard key={b.id} badge={b} earnedAt={badges[b.id]} isNew={fresh.has(b.id)} />
          ))}
        </ul>
      </Section>

      <Section title="Your numbers" icon="sparkles" className="mt-12">
        <Stats />
      </Section>

      <BackupZone />
      <ResetZone />
    </Container>
  );
}

function Section({
  title,
  icon,
  children,
  className,
  aside,
}: {
  title: string;
  icon: IconName;
  children: React.ReactNode;
  className?: string;
  aside?: string;
}) {
  return (
    <Reveal className={className}>
      <section aria-label={title}>
        <header className="mb-4 flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-xl border border-line bg-surface-2 text-primary-2">
            <Icon name={icon} size={18} />
          </span>
          <h2 className="text-xl font-semibold sm:text-2xl">{title}</h2>
          {aside && <span className="ml-auto text-sm text-muted">{aside}</span>}
        </header>
        {children}
      </section>
    </Reveal>
  );
}

// ------------------------------------------------------------------ XP ---
function XpCard() {
  const xp = useProgress((s) => s.xp);
  const lv = levelInfo(xp);
  const toGo = lv.need - lv.into;
  return (
    <TiltCard className="flex h-full flex-col p-5 sm:p-6">
      <p className="mb-4 text-xs font-semibold tracking-wider text-muted uppercase">Experience</p>
      <div className="flex items-center gap-5">
        <XpRing
          progress={lv.progress}
          size={128}
          stroke={11}
          className="shrink-0"
          label={`Level ${lv.level}. ${Math.round(lv.progress * 100)}% of the way to level ${lv.level + 1}.`}
        >
          <div className="leading-none">
            <p className="text-[10px] font-semibold tracking-widest text-muted uppercase">Level</p>
            <p className="font-display text-4xl font-bold text-ink">{lv.level}</p>
          </div>
        </XpRing>
        <div className="min-w-0">
          <p className="font-display text-3xl font-bold text-ink">
            <CountUp value={xp} /> <span className="text-base font-semibold text-muted">XP</span>
          </p>
          <p className="mt-1 text-sm text-ink-2">
            <b className="text-accent-ink">{toGo} XP</b> to level {lv.level + 1}
          </p>
          <p className="mt-0.5 font-mono text-xs text-muted">
            {lv.into} / {lv.need}
          </p>
        </div>
      </div>
      <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-1.5 border-t border-line pt-4 text-xs text-muted">
        <li>
          Exercise <b className="text-ink-2">+{XP.exercise.easy}–{XP.exercise.tricky}</b>
        </li>
        <li>
          Lesson done <b className="text-ink-2">+{XP.lessonComplete}</b>
        </li>
        <li>
          Quiz answer <b className="text-ink-2">+{XP.quizCorrect}</b>
        </li>
        <li>
          Challenge <b className="text-ink-2">+{XP.challenge.easy}–{XP.challenge.tricky}</b>
        </li>
      </ul>
    </TiltCard>
  );
}

// -------------------------------------------------------------- streak ---
function lastDays(n: number) {
  const out: { key: string; label: string; today: boolean }[] = [];
  const today = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
    out.push({ key: dayKey(d), label: d.toLocaleDateString(undefined, { weekday: "narrow" }), today: i === 0 });
  }
  return out;
}

function StreakCard() {
  const streak = useProgress((s) => s.streak);
  const activeDays = useProgress((s) => s.activeDays);
  const live = liveStreak(streak);
  const doneToday = streak.lastDay === dayKey();
  const days = lastDays(14);
  const active = new Set(activeDays);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <TiltCard className="flex h-full flex-col p-5 sm:p-6">
      <p className="mb-4 text-xs font-semibold tracking-wider text-muted uppercase">Daily streak</p>
      <div className="flex items-center gap-4">
        <span className={cn("grid size-20 shrink-0 place-items-center rounded-2xl", live > 0 ? "bg-[#ff9f43]/12" : "bg-surface-2")}>
          <StreakFlame active={live > 0} size={52} />
        </span>
        <div>
          <p className="font-display text-3xl font-bold text-ink">
            {live} <span className="text-base font-semibold text-muted">{live === 1 ? "day" : "days"}</span>
          </p>
          <p className="text-sm text-muted">
            Best: <b className="text-ink-2">{streak.best}</b> {streak.best === 1 ? "day" : "days"}
          </p>
        </div>
      </div>

      <div ref={ref} className="mt-5" aria-label="Your last 14 days" role="img">
        <div className="grid grid-cols-14 gap-1" style={{ gridTemplateColumns: "repeat(14, minmax(0, 1fr))" }}>
          {days.map((d, i) => {
            const on = active.has(d.key);
            return (
              <div key={d.key} className="flex flex-col items-center gap-1">
                <motion.span
                  className={cn(
                    "aspect-square w-full max-w-5 rounded-[5px]",
                    on ? "bg-gradient-to-t from-[#ff6b3d] to-[#ffd43b]" : "bg-surface-2 ring-1 ring-line",
                    d.today && "ring-2 ring-primary-2 ring-offset-1 ring-offset-bg",
                  )}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={inView ? { scale: 1, opacity: 1 } : undefined}
                  transition={{ ...softSpring, delay: i * 0.025 }}
                  title={`${d.key}${on ? ": practised" : ""}`}
                />
                <span className={cn("text-[9px] leading-none", d.today ? "font-bold text-ink" : "text-muted")}>{d.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      <p className={cn("mt-auto pt-4 text-sm", doneToday ? "text-success" : "text-ink-2")}>
        {doneToday ? (
          <span className="inline-flex items-center gap-1.5">
            <Icon name="check" size={15} strokeWidth={3} /> You've practised today. See you tomorrow!
          </span>
        ) : live > 0 ? (
          "Earn any XP today to keep your streak alive."
        ) : (
          "Earn any XP today to start a new streak."
        )}
      </p>
    </TiltCard>
  );
}

// ------------------------------------------------------------ continue ---
function ContinueCard() {
  const completed = useProgress((s) => s.completed);
  const lastLesson = useProgress((s) => s.lastLesson);
  const exercises = useProgress((s) => s.exercises);
  const allDone = LESSONS.every((l) => completed[l.id]);
  const pick =
    lastLesson && !completed[lastLesson] && isUnlocked(lastLesson, completed) ? lastLesson : currentLessonId(completed);
  const lesson = getLesson(pick)!;
  const lvl = LEVELS.find((l) => l.id === lesson.level)!;
  const solved = lesson.exerciseIds.filter((id) => exercises[id]?.solved).length;
  const number = lessonsInLevel(lesson.level).findIndex((l) => l.id === lesson.id) + 1;
  const started = LESSONS.some((l) => completed[l.id]) || solved > 0;

  if (allDone) {
    return (
      <TiltCard className="flex h-full flex-col items-start p-5 sm:p-6">
        <p className="mb-4 text-xs font-semibold tracking-wider text-muted uppercase">All done</p>
        <span className="mb-3 grid size-16 place-items-center rounded-2xl bg-accent/15 text-accent-ink">
          <Icon name="trophy" size={32} />
        </span>
        <p className="font-display text-xl font-semibold text-ink">You finished every lesson!</p>
        <p className="mt-1 text-sm text-muted">Keep your skills sharp with challenges in the practice arena.</p>
        <ButtonLink to="/practice" className="mt-auto" variant="accent">
          Go to the arena <Icon name="arrowRight" size={16} />
        </ButtonLink>
      </TiltCard>
    );
  }

  return (
    <TiltCard className="flex h-full flex-col p-5 sm:p-6">
      <p className="mb-4 text-xs font-semibold tracking-wider text-muted uppercase">{started ? "Pick up where you left off" : "Start here"}</p>
      <div className="flex items-center gap-4">
        <motion.div
          layoutId={`node-${lesson.id}`}
          transition={softSpring}
          className="grid size-16 shrink-0 place-items-center border-2 border-primary-2 font-mono text-sm font-bold text-ink"
          style={{
            borderRadius: lesson.kind === "project" ? 20 : 999,
            backgroundColor: "color-mix(in oklab, var(--primary) 40%, var(--elev))",
          }}
        >
          <span className={cn("px-1 text-center leading-none", lesson.glyph.length > 5 && "text-[11px]")}>{lesson.glyph}</span>
        </motion.div>
        <div className="min-w-0">
          <p className="text-xs text-muted">
            <span className="mr-1.5 inline-block size-2 rounded-full" style={{ background: lvl.color }} aria-hidden="true" />
            {lvl.name} · {lesson.kind === "project" ? "Mini project" : `Lesson ${number}`}
          </p>
          <p className="font-display text-lg leading-snug font-semibold text-ink">{lesson.title}</p>
        </div>
      </div>
      <p className="mt-3 line-clamp-2 text-sm text-muted">{lesson.summary}</p>
      <div className="mt-3 flex items-center gap-2 text-xs text-muted">
        Practice
        <span className="flex gap-1" aria-label={`${solved} of 3 exercises solved`}>
          {[0, 1, 2].map((i) => (
            <span key={i} className={cn("size-2.5 rounded-full", i < solved ? "bg-success" : "bg-surface-2 ring-1 ring-line-2")} />
          ))}
        </span>
        {solved}/3
      </div>
      <ButtonLink to={`/lesson/${lesson.id}`} className="mt-auto self-start" size="lg">
        {started ? "Continue" : "Start learning"} <Icon name="arrowRight" size={16} />
      </ButtonLink>
    </TiltCard>
  );
}

// -------------------------------------------------------------- levels ---
function LevelCard({ levelId, index }: { levelId: LevelId; index: number }) {
  const completed = useProgress((s) => s.completed);
  const level = LEVELS.find((l) => l.id === levelId)!;
  const lessons = lessonsInLevel(levelId);
  const done = lessons.filter((l) => completed[l.id]).length;
  const pct = Math.round((done / lessons.length) * 100);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const locked = !isUnlocked(lessons[0].id, completed);
  return (
    <div ref={ref} className="h-full">
      <TiltCard max={4} spot={level.color} className="p-5">
      <div className="mb-3 flex items-center gap-3">
        <span
          className="grid size-10 place-items-center rounded-xl font-display text-lg font-bold text-[#0b1220]"
          style={{ background: level.color }}
        >
          {level.id}
        </span>
        <div className="min-w-0">
          <p className="font-display font-semibold text-ink">{level.name}</p>
          <p className="text-xs text-muted">
            {done} of {lessons.length} lessons
            {locked && " · locked"}
          </p>
        </div>
        <p className="ml-auto font-display text-2xl font-bold text-ink tabular-nums">
          {inView ? <CountUp value={pct} suffix="%" /> : "0%"}
        </p>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-surface-2 ring-1 ring-line" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${level.name}: ${pct}% complete`}>
        <motion.div
          className="h-full w-full origin-left rounded-full"
          style={{ background: `linear-gradient(90deg, ${level.color}, var(--accent))` }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: inView ? pct / 100 : 0 }}
          transition={{ ...softSpring, delay: 0.15 + index * 0.1 }}
        />
      </div>
      <p className="mt-3 line-clamp-1 text-xs text-muted">{level.tagline}</p>
      </TiltCard>
    </div>
  );
}

// -------------------------------------------------------------- badges ---
function BadgeCard({ badge, earnedAt, isNew }: { badge: Badge; earnedAt?: number; isNew: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const ctx = useProgress();
  const earned = !!earnedAt;
  const progress = earned ? 1 : (badge.progress?.(ctx) ?? 0);
  // A new badge shows as locked until it scrolls into view, then flips over.
  const showEarned = earned && (!isNew || inView);
  const reduce = useReducedMotion();

  return (
    <motion.li
      ref={ref}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={softSpring}
      className={cn(
        "relative flex flex-col items-center rounded-[var(--radius-card)] border p-4 text-center transition-colors",
        earned ? "glass border-line" : "border-dashed border-line bg-transparent",
      )}
    >
      <AnimatePresence>
        {isNew && inView && (
          <motion.span
            initial={{ opacity: 0, scale: 0.5, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ ...softSpring, delay: 0.9 }}
            className="absolute top-2 right-2 rounded-full bg-accent px-1.5 py-0.5 text-[10px] font-bold text-[#1a1400]"
          >
            NEW
          </motion.span>
        )}
      </AnimatePresence>
      <motion.div
        whileHover={reduce ? undefined : { rotate: [0, -8, 6, -3, 0], scale: 1.06 }}
        transition={{ duration: 0.5 }}
      >
        <BadgeMedal
          key={showEarned ? "on" : "off"}
          badge={badge}
          earned={showEarned}
          reveal={isNew && showEarned}
          size={64}
          progress={inView ? progress : 0}
        />
      </motion.div>
      <p className={cn("mt-3 font-display text-sm font-semibold", earned ? "text-ink" : "text-ink-2")}>{badge.name}</p>
      <p className="mt-0.5 text-xs leading-snug text-muted">{badge.description}</p>
      <div className="mt-auto w-full pt-3">
        {earned ? (
          <p className="text-[11px] font-medium text-success">
            Earned {new Date(earnedAt!).toLocaleDateString(undefined, { day: "numeric", month: "short" })}
          </p>
        ) : (
          <div
            className="h-1.5 w-full overflow-hidden rounded-full bg-surface-2"
            role="progressbar"
            aria-label={`${badge.name} progress`}
            aria-valuenow={Math.round(progress * 100)}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <motion.div
              className="h-full w-full origin-left rounded-full"
              style={{ background: badge.color }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: inView ? progress : 0 }}
              transition={softSpring}
            />
          </div>
        )}
      </div>
    </motion.li>
  );
}

// --------------------------------------------------------------- stats ---
function Stats() {
  const s = useProgress();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const items: { label: string; value: number; icon: IconName; color: string; total?: number }[] = [
    { label: "Lessons complete", value: LESSONS.filter((l) => s.completed[l.id]).length, icon: "book", color: "var(--primary-2)", total: LESSONS.length },
    { label: "Challenges solved", value: challengesSolved(s), icon: "target", color: "var(--accent)", total: CHALLENGES.length },
    { label: "Code runs", value: s.stats.runs, icon: "play", color: "var(--success)" },
    { label: "Checks passed", value: s.stats.checksPassed, icon: "check", color: "#5ec8d8" },
    { label: "Errors fixed", value: s.stats.errorsFixed, icon: "bug", color: "var(--danger)" },
    { label: "Perfect quizzes", value: s.stats.perfectQuizzes, icon: "star", color: "#f2a65a" },
    { label: "Right predictions", value: s.stats.predictsRight, icon: "eye", color: "var(--dsa)" },
    { label: "Snippets saved", value: s.snippets.length, icon: "save", color: "#7db3e6" },
  ];
  return (
    <div ref={ref} className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {items.map((it) => (
        <TiltCard key={it.label} max={4} spot={it.color} className="group overflow-hidden p-4">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-8 -right-8 size-24 rounded-full opacity-25 blur-2xl transition-opacity duration-300 group-hover:opacity-50"
            style={{ background: it.color }}
          />
          <span
            className="mb-2 grid size-8 place-items-center rounded-lg transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
            style={{ color: it.color, background: `color-mix(in oklab, ${it.color} 16%, transparent)` }}
          >
            <Icon name={it.icon} size={16} />
          </span>
          <p className="font-display text-2xl font-bold text-ink tabular-nums">
            {inView ? <CountUp value={it.value} /> : 0}
            {it.total !== undefined && <span className="text-sm font-semibold text-muted"> / {it.total}</span>}
          </p>
          <p className="text-xs text-muted">{it.label}</p>
          {it.total !== undefined && (
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-surface-2">
              <motion.div
                className="h-full w-full origin-left rounded-full"
                style={{ background: it.color }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: inView ? it.value / it.total : 0 }}
                transition={softSpring}
              />
            </div>
          )}
        </TiltCard>
      ))}
    </div>
  );
}

// -------------------------------------------------------------- backup ---
function BackupZone() {
  const fileInput = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<ReturnType<typeof parseBackup> | null>(null);
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);

  async function pickFile(file: File | undefined) {
    if (!file) return;
    try {
      setPending(parseBackup(await file.text()));
      setMessage(null);
    } catch (e) {
      setPending(null);
      setMessage({ kind: "error", text: e instanceof Error ? e.message : "That file couldn't be read." });
    }
  }

  return (
    <div className="mt-16 rounded-[var(--radius-card)] border border-line bg-surface p-5">
      <div className="flex flex-wrap items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-ink">Back up your progress</p>
          <p className="text-sm text-muted">
            Progress lives in this browser only. Download a backup to keep it safe, or to carry on from another device.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant="secondary"
            onClick={() => {
              downloadBackup();
              setMessage({ kind: "ok", text: "Backup downloaded. Keep the file somewhere safe." });
            }}
            disabled={!hasSavedData()}
          >
            <Icon name="download" size={14} /> Download backup
          </Button>
          <Button size="sm" variant="ghost" onClick={() => fileInput.current?.click()}>
            <Icon name="upload" size={14} /> Restore…
          </Button>
          <input
            ref={fileInput}
            type="file"
            accept="application/json,.json"
            className="hidden"
            aria-hidden="true"
            tabIndex={-1}
            onChange={(e) => {
              void pickFile(e.target.files?.[0]);
              e.target.value = ""; // picking the same file again should still fire
            }}
          />
        </div>
      </div>

      <AnimatePresence initial={false}>
        {pending && (
          <motion.div
            key="confirm"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div role="group" aria-label="Confirm restore" className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
              <p className="min-w-0 flex-1 text-sm text-ink-2">
                Restore this backup ({describeBackup(pending)})?{" "}
                <span className="font-medium text-danger">It replaces everything saved in this browser.</span>
              </p>
              <Button size="sm" onClick={() => restoreBackup(pending)}>
                Restore and reload
              </Button>
              <Button size="sm" variant="ghost" onClick={() => setPending(null)}>
                Cancel
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {message && (
        <p role={message.kind === "error" ? "alert" : "status"} className={cn("mt-3 text-sm", message.kind === "error" ? "text-danger" : "text-success")}>
          {message.text}
        </p>
      )}
    </div>
  );
}

// --------------------------------------------------------------- reset ---
function ResetZone() {
  const resetAll = useProgress((s) => s.resetAll);
  const [confirm, setConfirm] = useState(false);
  const [done, setDone] = useState(false);
  return (
    <div className="mt-4 rounded-[var(--radius-card)] border border-dashed border-line p-5">
      <div className="flex flex-wrap items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-ink">Start over</p>
          <p className="text-sm text-muted">
            {done
              ? "All progress was cleared. Lesson 1 is waiting for you."
              : "Resetting clears XP, badges, saved code and snippets. Download a backup first if you might want them back."}
          </p>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          {confirm ? (
            <motion.div
              key="confirm"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Confirm reset"
            >
              <span className="text-sm font-medium text-danger">This can't be undone.</span>
              <Button
                size="sm"
                variant="danger"
                onClick={() => {
                  resetAll();
                  setConfirm(false);
                  setDone(true);
                }}
              >
                Yes, reset everything
              </Button>
              <Button size="sm" variant="ghost" onClick={() => setConfirm(false)}>
                Cancel
              </Button>
            </motion.div>
          ) : (
            <motion.div key="ask" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
              <Button size="sm" variant="secondary" onClick={() => setConfirm(true)}>
                <Icon name="trash" size={14} /> Reset progress
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
