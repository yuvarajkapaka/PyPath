import { useRef } from "react";
import { Link } from "react-router";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring } from "motion/react";
import type { DsaStepData } from "@/data/dsa/types";
import type { StepProgress } from "@/lib/dsa";
import { XpRing } from "@/components/game/XpRing";
import { Icon } from "@/components/ui/Icon";
import { useElementWidth } from "@/hooks/useElementWidth";
import { spring } from "@/lib/motion";
import { markOrigin } from "@/lib/flight";
import { cn } from "@/lib/cn";

interface Pos {
  x: number;
  y: number;
}
interface MetroLayout {
  cols: number;
  points: Pos[];
  path: string;
  height: number;
  label: (i: number) => { left: number; top: number; width: number; align: "left" | "center" };
}

const STATION = 58;

/**
 * Stations on one long metro line. Phones: a straight vertical line with labels on the right.
 * Wider: the line snakes across rows (straight runs, rounded corners), like a metro map.
 */
export function layoutMetro(width: number, n: number): MetroLayout {
  if (width < 640) {
    const x = 30;
    const gap = 116;
    const top = 48;
    const points = Array.from({ length: n }, (_, i) => ({ x, y: top + i * gap }));
    const end = top + (n - 1) * gap;
    return {
      cols: 1,
      points,
      path: `M ${x} 0 L ${x} ${end + 44}`,
      height: end + 70,
      label: (i) => ({ left: x + 44, top: points[i].y - 30, width: Math.max(160, width - x - 46), align: "left" }),
    };
  }
  const cols = width < 1024 ? 3 : 4;
  const mx = 120;
  const R = 34;
  const rowH = 236;
  const top = 64;
  const colW = (width - 2 * mx) / (cols - 1);
  const rows = Math.ceil(n / cols);
  const points = Array.from({ length: n }, (_, i) => {
    const r = Math.floor(i / cols);
    const c = i % cols;
    const cc = r % 2 === 0 ? c : cols - 1 - c;
    return { x: mx + cc * colW, y: top + r * rowH };
  });
  let d = `M ${mx - 76} ${top} L ${points[0].x} ${top}`;
  for (let r = 0; r < rows; r++) {
    const last = Math.min(n - 1, r * cols + cols - 1);
    const { x, y } = points[last];
    d += ` L ${x} ${y}`;
    const y2 = y + rowH;
    if (last < n - 1) {
      if (r % 2 === 0) {
        const xe = width - 36;
        d += ` L ${xe - R} ${y} A ${R} ${R} 0 0 1 ${xe} ${y + R} L ${xe} ${y2 - R} A ${R} ${R} 0 0 1 ${xe - R} ${y2}`;
      } else {
        const xe = 36;
        d += ` L ${xe + R} ${y} A ${R} ${R} 0 0 0 ${xe} ${y + R} L ${xe} ${y2 - R} A ${R} ${R} 0 0 0 ${xe + R} ${y2}`;
      }
    } else {
      d += ` L ${x + (r % 2 === 0 ? 64 : -64)} ${y}`;
    }
  }
  const labelW = Math.min(colW - 24, 232);
  return {
    cols,
    points,
    path: d,
    height: top + (rows - 1) * rowH + 160,
    label: (i) => {
      const left = Math.min(Math.max(points[i].x - labelW / 2, 0), width - labelW);
      return { left, top: points[i].y + STATION / 2 + 12, width: labelW, align: "center" };
    },
  };
}

export function MetroMap({
  steps,
  progress,
  currentN,
}: {
  steps: DsaStepData[];
  progress: Record<number, StepProgress>;
  currentN: number;
}) {
  const [ref, width] = useElementWidth<HTMLDivElement>();
  const scrollRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: scrollRef, offset: ["start 0.85", "end 0.65"] });
  const drawn = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.6 });
  const full = useMotionValue(1);

  const layout = width ? layoutMetro(width, steps.length) : null;
  const ci = Math.max(0, steps.findIndex((s) => s.n === currentN));

  return (
    <div ref={ref} className="relative w-full">
      <div ref={scrollRef} className="relative" style={{ height: layout?.height ?? 900 }}>
        {layout && (
          <>
            <svg width={width} height={layout.height} className="absolute inset-0 overflow-visible" aria-hidden="true">
              <path d={layout.path} fill="none" stroke="var(--line-2)" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
              <motion.path
                d={layout.path}
                fill="none"
                stroke="var(--dsa)"
                strokeWidth={6}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ pathLength: reduce ? full : drawn }}
              />
            </svg>

            <ol aria-label="DSA roadmap: 20 stations" className="absolute inset-0">
              {steps.map((s, i) => (
                <Station
                  key={s.n}
                  step={s}
                  pos={layout.points[i]}
                  label={layout.label(i)}
                  progress={progress[s.n]}
                  current={s.n === currentN}
                />
              ))}
            </ol>

            <Train pos={layout.points[ci]} />
          </>
        )}
      </div>
    </div>
  );
}

function Station({
  step,
  pos,
  label,
  progress: p,
  current,
}: {
  step: DsaStepData;
  pos: Pos;
  label: { left: number; top: number; width: number; align: "left" | "center" };
  progress: StepProgress;
  current: boolean;
}) {
  const reduce = useReducedMotion();
  const empty = p.total === 0;
  const name = `Step ${step.n}: ${step.title}. ${empty ? "Coming soon" : `${p.solved} of ${p.total} done`}${current ? ". You are here" : ""}`;
  return (
    <li className="absolute" style={{ left: pos.x - STATION / 2, top: pos.y - STATION / 2, width: STATION, height: STATION }}>
      <Link
        to={`/dsa/step/${step.slug}`}
        aria-label={name}
        onClick={(e) => markOrigin(`dsa-station-${step.n}`, e.currentTarget.querySelector("[data-station]"))}
        className="group block size-full rounded-full focus-visible:outline-offset-4">
        {current && !reduce && (
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-dsa/40"
            initial={{ scale: 1, opacity: 0 }}
            whileInView={{ scale: [1, 1.55, 1, 1.55], opacity: [0.55, 0, 0.55, 0] }}
            viewport={{ once: true }}
            transition={{ duration: 2.4, ease: "easeOut", times: [0, 0.45, 0.5, 1], delay: 0.4 }}
          />
        )}
        <motion.div
          data-station
          transition={spring}
          whileHover={reduce ? undefined : { scale: 1.05 }}
          className={cn(
            "relative grid size-full place-items-center rounded-full bg-elev shadow-[0_8px_24px_-12px_rgb(0_0_0/0.6)]",
            empty && "border-2 border-dashed border-line-2",
          )}
        >
          {empty ? (
            <span className="font-display text-lg font-bold text-muted">{step.n}</span>
          ) : (
            <XpRing progress={p.progress} size={STATION} stroke={5} from="var(--dsa)" to="var(--dsa-2)">
              <span className={cn("font-display text-lg font-bold", p.done ? "text-dsa-2" : "text-ink")}>{step.n}</span>
            </XpRing>
          )}
          {p.done && (
            <span className="absolute -right-1 -bottom-1 grid size-6 place-items-center rounded-full bg-success text-[#08130d] ring-4 ring-bg">
              <Icon name="check" size={13} strokeWidth={3} />
            </span>
          )}
        </motion.div>

        <motion.span
          aria-hidden="true"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className={cn(
            "absolute block rounded-xl px-2 py-1",
            label.align === "center" ? "text-center" : "text-left",
          )}
          style={{ left: label.left - (pos.x - STATION / 2), top: label.top - (pos.y - STATION / 2), width: label.width }}
        >
          <span className="block font-mono text-[10.5px] font-semibold tracking-wider text-dsa-2 uppercase">
            Step {step.n}
            {current && <span className="ml-1.5 rounded-full bg-dsa px-1.5 py-px text-[9.5px] text-white">You are here</span>}
          </span>
          <span className="mt-0.5 block font-display text-[15px] leading-snug font-semibold text-ink group-hover:text-dsa-2">{step.title}</span>
          <span className="mt-0.5 block text-xs text-muted">{empty ? "Coming soon" : `${p.solved} / ${p.total} done`}</span>
        </motion.span>
      </Link>
    </li>
  );
}

/** The little train waiting at the learner's current station. */
function Train({ pos }: { pos: Pos }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0"
      initial={false}
      animate={{ x: pos.x - 19, y: pos.y - STATION / 2 - 34 }}
      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 90, damping: 18 }}
    >
      <svg width="38" height="28" viewBox="0 0 38 28">
        <rect x="3" y="2" width="32" height="19" rx="6" fill="var(--dsa)" />
        <rect x="7" y="6" width="9" height="7" rx="2" fill="var(--bg)" opacity="0.85" />
        <rect x="19" y="6" width="12" height="7" rx="2" fill="var(--bg)" opacity="0.85" />
        <rect x="3" y="15" width="32" height="2.5" fill="var(--dsa-2)" />
        <circle cx="11" cy="23" r="3.2" fill="var(--ink)" />
        <circle cx="27" cy="23" r="3.2" fill="var(--ink)" />
      </svg>
    </motion.div>
  );
}
