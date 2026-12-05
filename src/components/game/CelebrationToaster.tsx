import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router";
import { AnimatePresence, motion, useAnimate, type AnimationPlaybackControls } from "motion/react";
import { useCelebrations, type Celebration } from "@/store/celebrationStore";
import { badgeById } from "@/content/badges";
import { getLesson, nextLesson } from "@/content";
import { BadgeMedal } from "./BadgeMedal";
import { StreakFlame } from "./StreakFlame";
import { XpRing } from "./XpRing";
import { DrawCheck } from "@/components/ui/DrawCheck";
import { Icon } from "@/components/ui/Icon";
import { burst } from "@/lib/confetti";
import { DSA_ITEMS, DSA_STEPS } from "@/data/dsa";
import { REVIEW_DAYS, REVIEW_MASTERED } from "@/store/dsaStore";
import { softSpring } from "@/lib/motion";

type Item = Celebration & { key: number };

const LIFETIME: Record<Celebration["kind"], number> = { xp: 0, streak: 3600, level: 4800, badge: 5600, lesson: 4200, dsaStep: 6000, review: 3600 };

/**
 * Pops up streak, level-up, badge and lesson-complete toasts.
 * XP gains are shown by the nav pill instead, so they're dropped here.
 */
export function CelebrationToaster() {
  const queue = useCelebrations((s) => s.queue);
  const dismiss = useCelebrations((s) => s.dismiss);
  const { pathname } = useLocation();

  // The lesson page already shows its own "Lesson complete!" card.
  const hidden = (c: Item) => c.kind === "xp" || (c.kind === "lesson" && pathname === `/lesson/${c.lessonId}`);
  useEffect(() => {
    queue.filter(hidden).forEach((c) => dismiss(c.key));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queue, pathname, dismiss]);

  const visible = queue.filter((c) => !hidden(c)).slice(-3);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed right-3 bottom-24 z-50 flex w-[min(360px,calc(100vw-1.5rem))] flex-col items-stretch gap-2 md:right-auto md:bottom-6 md:left-6"
    >
      <AnimatePresence initial={false} mode="popLayout">
        {visible.map((c) => (
          <Toast key={c.key} item={c} onDone={() => dismiss(c.key)} />
        ))}
      </AnimatePresence>
    </div>
  );
}

function Toast({ item, onDone }: { item: Item; onDone: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  const [barScope, animateBar] = useAnimate<HTMLSpanElement>();
  const timer = useRef<AnimationPlaybackControls | null>(null);

  // The shrinking bar *is* the timer: hovering pauses it, leaving resumes it.
  useEffect(() => {
    if (!barScope.current) return;
    let cancelled = false;
    const ctl = animateBar(barScope.current, { scaleX: [1, 0] }, { duration: LIFETIME[item.kind] / 1000, ease: "linear" });
    timer.current = ctl;
    void ctl.then(() => {
      if (!cancelled) doneRef.current();
    });
    return () => {
      cancelled = true;
      ctl.stop();
    };
  }, [animateBar, barScope, item.kind]);

  useEffect(() => {
    if (item.kind === "level" || item.kind === "dsaStep") burst(null, true);
    if (item.kind !== "badge") return;
    const t = setTimeout(() => burst(ref.current), 450);
    return () => clearTimeout(t);
  }, [item.kind]);

  return (
    <motion.div
      ref={ref}
      layout
      role="status"
      initial={{ opacity: 0, y: 24, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: -48, scale: 0.96, transition: { duration: 0.2 } }}
      transition={softSpring}
      onPointerEnter={() => timer.current?.pause()}
      onPointerLeave={() => timer.current?.play()}
      onFocus={() => timer.current?.pause()}
      onBlur={() => timer.current?.play()}
      className="glass-strong pointer-events-auto relative flex items-center gap-3 overflow-hidden rounded-2xl p-3 pr-9"
    >
      <Body item={item} />
      <button
        type="button"
        onClick={onDone}
        aria-label="Dismiss"
        className="absolute top-2 right-2 grid size-6 place-items-center rounded-md text-muted transition-colors hover:bg-surface-2 hover:text-ink"
      >
        <Icon name="x" size={14} />
      </button>
      {/* time-left bar */}
      <span
        ref={barScope}
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-gradient-to-r from-primary-2 to-accent"
      />
    </motion.div>
  );
}

function Body({ item }: { item: Item }) {
  switch (item.kind) {
    case "streak":
      return (
        <>
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#ff9f43]/12">
            <StreakFlame active size={30} />
          </span>
          <Text
            eyebrow="Daily streak"
            title={item.count === 1 ? "Streak started!" : `${item.count}-day streak!`}
            text={item.count === 1 ? "Practise again tomorrow to keep the flame going." : "You practised again today. Keep it going!"}
          />
        </>
      );
    case "level":
      return (
        <>
          <XpRing progress={1} size={48} stroke={5} className="shrink-0">
            <span className="font-display text-base font-bold">{item.level}</span>
          </XpRing>
          <Text eyebrow="Level up" title={`You reached level ${item.level}!`} text="Every exercise makes you a little sharper." />
        </>
      );
    case "badge": {
      const b = badgeById(item.id);
      if (!b) return null;
      return (
        <>
          <BadgeMedal badge={b} earned reveal size={52} className="shrink-0" />
          <div className="min-w-0">
            <Text eyebrow="Badge unlocked" title={b.name} text={b.description} />
            <Link to="/progress" className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-primary-2 hover:underline">
              See all badges <Icon name="arrowRight" size={12} />
            </Link>
          </div>
        </>
      );
    }
    case "lesson": {
      const l = getLesson(item.lessonId);
      const next = nextLesson(item.lessonId);
      return (
        <>
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-success/12 text-success">
            <DrawCheck size={30} />
          </span>
          <Text
            eyebrow="Lesson complete"
            title={l?.title ?? "Nice work!"}
            text={next ? `"${next.title}" is now unlocked.` : "That was the final stop. Amazing!"}
          />
        </>
      );
    }
    case "dsaStep": {
      const step = DSA_STEPS[item.step - 1];
      const next = DSA_STEPS.slice(item.step).find((st) => st.topics.length);
      return (
        <>
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-dsa/15 text-dsa-2">
            <Icon name="trophy" size={26} />
          </span>
          <div className="min-w-0">
            <Text eyebrow={`Step ${item.step} cleared`} title={step?.title ?? "Station cleared!"} text={next ? `Next stop: Step ${next.n}, ${next.title}.` : "That was the final station. Incredible work!"} />
            <Link to="/dsa" className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-dsa-2 hover:underline">
              Back to the metro <Icon name="arrowRight" size={12} />
            </Link>
          </div>
        </>
      );
    }
    case "review": {
      const it = DSA_ITEMS.find((x) => x.id === item.itemId);
      const mastered = item.stage >= REVIEW_MASTERED;
      return (
        <>
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-success/12 text-success">
            <DrawCheck size={30} />
          </span>
          <Text
            eyebrow={mastered ? "Mastered" : "Review done"}
            title={it?.title ?? "Nice recall!"}
            text={mastered ? "All four reviews passed. This one is yours for good." : `It comes back in ${REVIEW_DAYS[item.stage]} days.`}
          />
        </>
      );
    }
    default:
      return null;
  }
}

function Text({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <div className="min-w-0">
      <p className="text-[11px] font-semibold tracking-wider text-accent-ink uppercase">{eyebrow}</p>
      <p className="font-display leading-snug font-semibold text-ink">{title}</p>
      <p className="text-sm leading-snug text-muted">{text}</p>
    </div>
  );
}
