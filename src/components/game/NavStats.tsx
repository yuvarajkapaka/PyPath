import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion, useAnimate, useReducedMotion } from "motion/react";
import { levelInfo, liveStreak, useProgress } from "@/store/progressStore";
import { CountUp } from "@/components/ui/CountUp";
import { XpRing } from "./XpRing";
import { StreakFlame } from "./StreakFlame";
import { spring } from "@/lib/motion";
import { isXpFlightExpected, XP_LANDED } from "@/lib/xpFlight";

/** Streak + level/XP pill in the top bar. XP gains float out of it as "+15". */
export function NavStats() {
  const xp = useProgress((s) => s.xp);
  const streak = useProgress((s) => s.streak);
  const live = liveStreak(streak);
  const reduce = useReducedMotion();
  // What the bar shows. It trails the real XP while an earned "+N XP" chip is flying up here,
  // so the ring fills when the chip lands rather than before it sets off.
  const [shown, setShown] = useState(xp);
  const lv = levelInfo(shown);
  const prev = useRef(xp);
  const [gains, setGains] = useState<{ key: number; amount: number }[]>([]);
  const [ringScope, animateRing] = useAnimate<HTMLSpanElement>();
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const diff = xp - prev.current;
    prev.current = xp;
    if (diff <= 0) {
      setShown(xp);
      return;
    }
    const bump = (flown: boolean) => {
      setShown(useProgress.getState().xp);
      if (!reduce && ringScope.current) {
        void animateRing(ringScope.current, { scale: [1, 1.22, 1] }, { duration: 0.4, ease: "easeOut" });
      }
      if (flown) return; // the flying chip already said "+N"
      const key = Date.now() + Math.random();
      setGains((g) => [...g.slice(-2), { key, amount: diff }]);
      timers.current.push(setTimeout(() => setGains((g) => g.filter((x) => x.key !== key)), 1600));
    };
    // Give a result card a moment to announce a flight, then either wait for it or bump now.
    const check = setTimeout(() => {
      if (!isXpFlightExpected()) return bump(false);
      const fallback = setTimeout(() => {
        window.removeEventListener(XP_LANDED, onLand);
        bump(false);
      }, 2600);
      function onLand() {
        clearTimeout(fallback);
        bump(true);
      }
      window.addEventListener(XP_LANDED, onLand, { once: true });
      timers.current.push(fallback);
    }, 60);
    timers.current.push(check);
  }, [xp, reduce, animateRing, ringScope]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const label = `${live}-day streak. Level ${lv.level}, ${xp} XP. ${lv.need - lv.into} XP to level ${lv.level + 1}. Open progress.`;

  return (
    <div className="relative">
      <motion.div whileTap={{ scale: 0.97 }} transition={spring} tabIndex={-1}>
        <Link
          to="/progress"
          aria-label={label}
          title={label}
          className="flex h-10 items-center gap-2.5 rounded-xl border border-line bg-surface px-2.5 text-sm font-semibold text-ink transition-colors hover:border-line-2 hover:bg-surface-2"
        >
          <span className="flex items-center gap-1">
            <StreakFlame active={live > 0} size={20} />
            <span className={live > 0 ? "text-ink" : "text-muted"}>{live}</span>
          </span>
          <span className="h-5 w-px bg-line-2" aria-hidden="true" />
          <span className="flex items-center gap-1.5">
            <span ref={ringScope} data-xp-target className="inline-block">
              <XpRing progress={lv.progress} size={26} stroke={3.5}>
                <span className="font-mono text-[10px] leading-none font-bold">{lv.level}</span>
              </XpRing>
            </span>
            <span className="hidden font-mono text-[13px] tabular-nums lg:inline">
              <CountUp value={shown} from={shown} /> <span className="text-muted">XP</span>
            </span>
          </span>
        </Link>
      </motion.div>

      <AnimatePresence>
        {gains.map((g) => (
          <motion.span
            key={g.key}
            aria-hidden="true"
            className="pointer-events-none absolute top-full right-2 mt-1 rounded-full bg-accent px-2 py-0.5 font-mono text-xs font-bold text-[#1a1400] shadow-lg"
            initial={{ opacity: 0, y: -10, scale: 0.7 }}
            animate={{ opacity: 1, y: 4, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.9 }}
            transition={spring}
          >
            +{g.amount} XP
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
}
