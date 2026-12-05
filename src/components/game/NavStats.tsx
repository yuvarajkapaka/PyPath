import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion, useAnimate, useReducedMotion } from "motion/react";
import { levelInfo, liveStreak, useProgress } from "@/store/progressStore";
import { CountUp } from "@/components/ui/CountUp";
import { XpRing } from "./XpRing";
import { StreakFlame } from "./StreakFlame";
import { spring } from "@/lib/motion";

/** Streak + level/XP pill in the top bar. XP gains float out of it as "+15". */
export function NavStats() {
  const xp = useProgress((s) => s.xp);
  const streak = useProgress((s) => s.streak);
  const live = liveStreak(streak);
  const lv = levelInfo(xp);
  const reduce = useReducedMotion();
  const prev = useRef(xp);
  const [gains, setGains] = useState<{ key: number; amount: number }[]>([]);
  const [ringScope, animateRing] = useAnimate<HTMLSpanElement>();

  useEffect(() => {
    const diff = xp - prev.current;
    prev.current = xp;
    if (diff <= 0) return;
    const key = Date.now() + Math.random();
    setGains((g) => [...g.slice(-2), { key, amount: diff }]);
    if (!reduce && ringScope.current) {
      void animateRing(ringScope.current, { scale: [1, 1.18, 1] }, { duration: 0.35, ease: "easeOut" });
    }
    const t = setTimeout(() => setGains((g) => g.filter((x) => x.key !== key)), 1600);
    return () => clearTimeout(t);
  }, [xp, reduce, animateRing, ringScope]);

  const label = `${live}-day streak. Level ${lv.level}, ${xp} XP. ${lv.need - lv.into} XP to level ${lv.level + 1}. Open progress.`;

  return (
    <div className="relative">
      <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }} transition={spring} tabIndex={-1}>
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
            <span ref={ringScope} className="inline-block">
              <XpRing progress={lv.progress} size={26} stroke={3.5}>
                <span className="font-mono text-[10px] leading-none font-bold">{lv.level}</span>
              </XpRing>
            </span>
            <span className="hidden font-mono text-[13px] tabular-nums lg:inline">
              <CountUp value={xp} from={xp} /> <span className="text-muted">XP</span>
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
