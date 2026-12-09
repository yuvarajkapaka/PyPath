import { createContext, Fragment, useContext, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type {
  Box,
  BoxesPanel,
  ChainPanel,
  CodePanel,
  FlowPanel,
  GraphPanel,
  GridPanel,
  NotePanel,
  OutputPanel,
  Panel,
  RowPanel,
  SceneVisual as Scene,
  Shown,
  StackPanel,
  TablePanel,
  Tone,
  TreePanel,
  VarsPanel,
} from "@/content/visual";
import { Rich } from "@/components/lesson/RichText";
import { tokenLines } from "@/components/editor/StaticCode";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

const spring = { type: "spring", stiffness: 420, damping: 32 } as const;
/** A livelier spring for things that land (stack pushes, new cells). */
const bouncy = { type: "spring", stiffness: 520, damping: 20 } as const;

/** Cell/box colours for each tone. `--viz` is the accent (blue for lessons, violet for DSA). */
const TONE: Record<Tone | "none", string> = {
  none: "border-line-2 bg-elev/70 text-ink-2",
  hi: "border-[var(--viz)] bg-[linear-gradient(160deg,color-mix(in_oklab,var(--viz)_34%,transparent),color-mix(in_oklab,var(--viz)_12%,transparent))] text-ink shadow-[0_0_0_3px_color-mix(in_oklab,var(--viz)_22%,transparent),0_6px_18px_-6px_color-mix(in_oklab,var(--viz)_70%,transparent)]",
  ok: "border-success/80 bg-[linear-gradient(160deg,color-mix(in_oklab,var(--success)_28%,transparent),color-mix(in_oklab,var(--success)_10%,transparent))] text-ink shadow-[0_6px_18px_-8px_color-mix(in_oklab,var(--success)_70%,transparent)]",
  bad: "border-danger/80 bg-[linear-gradient(160deg,color-mix(in_oklab,var(--danger)_28%,transparent),color-mix(in_oklab,var(--danger)_10%,transparent))] text-ink shadow-[0_6px_18px_-8px_color-mix(in_oklab,var(--danger)_70%,transparent)]",
  dim: "border-line bg-transparent text-muted opacity-45",
};
const RING: Record<Tone | "none", string | null> = { hi: "var(--viz)", ok: "var(--success)", bad: "var(--danger)", none: null, dim: null };

function toneOf(i: number, p: { hi?: number[]; ok?: number[]; bad?: number[]; dim?: number[] }): Tone | "none" {
  if (p.bad?.includes(i)) return "bad";
  if (p.ok?.includes(i)) return "ok";
  if (p.hi?.includes(i)) return "hi";
  if (p.dim?.includes(i)) return "dim";
  return "none";
}

/** Lets a code panel jump to the step where one of its lines runs. */
const SceneCtx = createContext<{ reduce: boolean; jump: (panelId: string, line: number) => number | null }>({ reduce: false, jump: () => null });

/** Set by SceneVisual: go to a step (used by code lines). */
const JumpCtx = createContext<(step: number) => void>(() => {});

const SPEEDS = [0.5, 1, 2] as const;

/** A step-by-step picture made of panels. Play, step with the buttons, swipe, or use ←/→/Space when focused. */
export function SceneVisual({ visual, tone = "lesson" }: { visual: Scene; tone?: "lesson" | "dsa" }) {
  const reduce = !!useReducedMotion();
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<(typeof SPEEDS)[number]>(1);
  const [touched, setTouched] = useState(false);
  const [finished, setFinished] = useState(0);
  const frames = visual.frames;
  const last = frames.length - 1;
  const f = frames[Math.min(i, last)];
  const ref = useRef<HTMLElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const delay = (reduce ? 3400 : 2600) / speed;

  const go = (n: number, stop = true) => {
    const next = Math.max(0, Math.min(last, n));
    setTouched(true);
    if (stop) setPlaying(false);
    setDir(next >= i ? 1 : -1);
    setI(next);
  };

  useEffect(() => {
    if (i === last && last > 0) setFinished((n) => n + 1);
  }, [i, last]);

  useEffect(() => {
    if (!playing) return;
    if (i >= last) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => {
      setDir(1);
      setI((n) => n + 1);
    }, delay);
    return () => clearTimeout(t);
  }, [playing, i, last, delay]);

  /** "panelId:line" → the first step where that code line is running. */
  const lineSteps = useMemo(() => {
    const m = new Map<string, number>();
    frames.forEach((fr, k) =>
      fr.panels.forEach((p) => {
        if (p.kind === "code" && p.line && !m.has(`${p.id}:${p.line}`)) m.set(`${p.id}:${p.line}`, k);
      }),
    );
    return m;
  }, [frames]);
  const ctx = useMemo(() => ({ reduce, jump: (id: string, line: number) => lineSteps.get(`${id}:${line}`) ?? null }), [reduce, lineSteps]);

  const style = { "--viz": tone === "dsa" ? "var(--dsa)" : "var(--primary-2)" } as CSSProperties;
  const accentText = tone === "dsa" ? "text-dsa-2" : "text-primary-2";
  const togglePlay = () => {
    setTouched(true);
    if (i >= last) {
      setDir(-1);
      setI(0);
    }
    setPlaying((p) => !p || i >= last);
  };

  return (
    <SceneCtx.Provider value={ctx}>
      <JumpCtx.Provider value={go}>
      <figure
        ref={ref}
        style={style}
        tabIndex={0}
        aria-roledescription="step-by-step picture"
        aria-label={`${visual.title}. Use left and right arrow keys to step, space to play.`}
        onKeyDown={(e) => {
          if (e.target !== ref.current) return;
          if (e.key === "ArrowRight") {
            e.preventDefault();
            go(i + 1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            go(i - 1);
          } else if (e.key === "Home") {
            e.preventDefault();
            go(0);
          } else if (e.key === "End") {
            e.preventDefault();
            go(last);
          } else if (e.key === " ") {
            e.preventDefault();
            togglePlay();
          }
        }}
        className="scene relative overflow-hidden rounded-[var(--radius-card)] border border-[color-mix(in_oklab,var(--viz)_28%,var(--line))] bg-code shadow-[0_18px_50px_-28px_color-mix(in_oklab,var(--viz)_60%,transparent)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--viz)]"
      >
        <figcaption className="flex items-center justify-between gap-3 border-b border-line bg-[linear-gradient(90deg,color-mix(in_oklab,var(--viz)_12%,transparent),transparent_60%)] px-3 py-2.5 sm:px-4">
          <span className="flex min-w-0 items-center gap-2.5">
            <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[linear-gradient(135deg,var(--viz),color-mix(in_oklab,var(--viz)_45%,var(--accent)))] text-white shadow-[0_4px_12px_-4px_var(--viz)]">
              <Icon name="sparkles" size={15} />
            </span>
            <span className="truncate text-[13px] font-semibold text-ink">{visual.title}</span>
          </span>
          <span className="shrink-0 rounded-full bg-surface-2 px-2.5 py-1 font-mono text-[11px] whitespace-nowrap text-muted tabular-nums">
            step <span className={cn("font-semibold", accentText)}>{i + 1}</span> / {frames.length}
          </span>
        </figcaption>

        <div
          className="scene-stage relative flex min-h-48 touch-pan-y flex-wrap items-start justify-center gap-3 overflow-x-auto px-3 py-5 sm:gap-4 sm:px-5 sm:py-6"
          onPointerDown={(e) => {
            if (e.pointerType === "mouse" || scrollsSideways(e.target as HTMLElement, e.currentTarget)) return;
            swipe.current = { x: e.clientX, y: e.clientY };
          }}
          onPointerUp={(e) => {
            const s = swipe.current;
            swipe.current = null;
            if (!s) return;
            const dx = e.clientX - s.x;
            const dy = e.clientY - s.y;
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(i + (dx < 0 ? 1 : -1));
          }}
          onPointerCancel={() => (swipe.current = null)}
        >
          <AnimatePresence initial={false}>
            {f.panels.map((p) => (
              <PanelCard key={p.id} panel={p} />
            ))}
          </AnimatePresence>
        </div>

        <div className="flex min-h-16 items-start gap-3 border-t border-line px-4 py-3">
          <motion.span
            key={i}
            initial={reduce ? false : { scale: 0.4, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={bouncy}
            aria-hidden="true"
            className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-[var(--viz)] font-mono text-[11px] font-bold text-white"
          >
            {i + 1}
          </motion.span>
          <div className="relative min-w-0 flex-1 overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={i}
                aria-live="polite"
                initial={reduce ? { opacity: 0 } : { opacity: 0, x: 18 * dir }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, x: -18 * dir }}
                transition={{ duration: 0.18 }}
                className="text-[14.5px] leading-relaxed text-ink"
              >
                <Rich text={f.caption} />
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        <div className="border-t border-line px-3 py-2.5">
          <div className="mb-2.5 flex gap-1" aria-hidden="true">
            {frames.map((_, k) => (
              <button
                key={k}
                type="button"
                tabIndex={-1}
                title={`Step ${k + 1}`}
                onClick={() => go(k)}
                className="group relative h-2 flex-1 cursor-pointer overflow-hidden rounded-full bg-line-2 py-0 transition-[height] hover:h-2.5"
              >
                {k < i && <span className="absolute inset-0 rounded-full bg-[color-mix(in_oklab,var(--viz)_65%,transparent)]" />}
                {k === i && (
                  <span
                    key={`${i}-${playing}-${speed}`}
                    className={cn(
                      "absolute inset-y-0 left-0 rounded-full bg-[linear-gradient(90deg,var(--viz),color-mix(in_oklab,var(--viz)_50%,var(--accent)))]",
                      playing && i < last ? "scene-fill" : "w-full",
                    )}
                    style={playing && i < last ? { animationDuration: `${delay}ms` } : undefined}
                  />
                )}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1 rounded-lg bg-surface-2 p-0.5" role="group" aria-label="Playback speed">
              {SPEEDS.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={speed === s}
                  onClick={() => setSpeed(s)}
                  className={cn(
                    "h-7 rounded-md px-2 font-mono text-[11px] font-semibold transition-colors",
                    speed === s ? "bg-[var(--viz)] text-white shadow-sm" : "text-muted hover:text-ink",
                  )}
                >
                  {s}×
                </button>
              ))}
            </div>
            <AnimatePresence>
              {finished > 0 && i === last && (
                <motion.span
                  key={finished}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.6, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={bouncy}
                  className="relative hidden items-center gap-1 rounded-full bg-success/15 px-2.5 py-1 text-[11.5px] font-semibold text-success sm:inline-flex"
                >
                  {!reduce && <Burst />}
                  <Icon name="check" size={12} strokeWidth={3} /> All steps seen
                </motion.span>
              )}
            </AnimatePresence>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => go(i - 1)}
                disabled={i === 0}
                aria-label="Previous step"
                className="grid size-9 place-items-center rounded-lg text-ink-2 transition hover:bg-surface-2 active:scale-90 disabled:opacity-40"
              >
                <Icon name="arrowLeft" size={16} />
              </button>
              <button
                type="button"
                onClick={togglePlay}
                className={cn(
                  "inline-flex h-9 items-center gap-1.5 rounded-lg bg-[color-mix(in_oklab,var(--viz)_18%,transparent)] px-3.5 text-sm font-semibold transition hover:bg-[color-mix(in_oklab,var(--viz)_28%,transparent)] active:scale-95",
                  accentText,
                  !touched && !reduce && "scene-pulse",
                )}
              >
                <Icon name={playing ? "pause" : i >= last ? "reset" : "play"} size={14} /> {playing ? "Pause" : i >= last ? "Replay" : "Play"}
              </button>
              <button
                type="button"
                onClick={() => go(i + 1)}
                disabled={i === last}
                aria-label="Next step"
                className="grid size-9 place-items-center rounded-lg text-ink-2 transition hover:bg-surface-2 active:scale-90 disabled:opacity-40"
              >
                <Icon name="arrowRight" size={16} />
              </button>
            </div>
          </div>
        </div>
      </figure>
      </JumpCtx.Provider>
    </SceneCtx.Provider>
  );
}

/** True if a swipe started inside something that scrolls sideways (a wide row): let it scroll instead. */
function scrollsSideways(el: HTMLElement | null, stop: HTMLElement) {
  for (let n = el; n && n !== stop; n = n.parentElement) if (n.scrollWidth > n.clientWidth + 2) return true;
  return false;
}

/** Little dots flying out of the "All steps seen" badge. */
function Burst() {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0">
      {Array.from({ length: 10 }, (_, k) => {
        const a = (k / 10) * Math.PI * 2;
        return (
          <motion.span
            key={k}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{ x: Math.cos(a) * 46, y: Math.sin(a) * 22, opacity: 0, scale: 0.4 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="absolute top-1/2 left-1/2 size-1.5 rounded-full"
            style={{ background: `var(--p${k % 6})` }}
          />
        );
      })}
    </span>
  );
}

/* ───────────── Panel frame: colour + little picture per kind ───────────── */

const KIND_LABEL: Record<Panel["kind"], string> = {
  vars: "names",
  row: "row",
  table: "table",
  stack: "stack",
  output: "output",
  code: "code",
  chain: "linked list",
  tree: "tree",
  graph: "graph",
  grid: "grid",
  boxes: "boxes",
  flow: "flow",
  note: "note",
};

/** Small two-tone drawings, one per panel kind. */
function Illo({ kind }: { kind: Panel["kind"] }) {
  const soft = { fill: "currentColor", fillOpacity: 0.28 };
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  let body: ReactNode;
  switch (kind) {
    case "vars":
      body = (
        <>
          <path d="M3.5 4.5h7.2l9 9-6.3 6.3-9-9.1V4.5Z" {...common} {...soft} />
          <circle cx="7.6" cy="8.5" r="1.4" {...common} />
        </>
      );
      break;
    case "row":
      body = (
        <>
          <rect x="2" y="8" width="6" height="8" rx="1.5" {...common} {...soft} />
          <rect x="9" y="8" width="6" height="8" rx="1.5" {...common} />
          <rect x="16" y="8" width="6" height="8" rx="1.5" {...common} />
        </>
      );
      break;
    case "table":
      body = (
        <>
          <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" {...common} />
          <path d="M3.5 9h17" {...common} />
          <path d="M10 9v11.5" {...common} />
          <rect x="4.5" y="4.5" width="15" height="3.5" rx="1" fill="currentColor" fillOpacity={0.28} />
        </>
      );
      break;
    case "stack":
      body = (
        <>
          <rect x="4" y="15.5" width="16" height="4.5" rx="1.5" {...common} />
          <rect x="5" y="10" width="14" height="4.5" rx="1.5" {...common} />
          <rect x="6" y="4.5" width="12" height="4.5" rx="1.5" {...common} {...soft} />
        </>
      );
      break;
    case "output":
      body = (
        <>
          <rect x="2.5" y="4" width="19" height="16" rx="2.5" {...common} {...soft} />
          <path d="m6.5 9.5 3 2.5-3 2.5M12 15h5" {...common} />
        </>
      );
      break;
    case "code":
      body = <path d="M9 4.5c-2 0-2.8 1-2.8 2.8v2.4L4.2 12l2 2.3v2.4c0 1.8.8 2.8 2.8 2.8m6-15c2 0 2.8 1 2.8 2.8v2.4l2 2.3-2 2.3v2.4c0 1.8-.8 2.8-2.8 2.8" {...common} />;
      break;
    case "chain":
      body = (
        <>
          <rect x="1.8" y="8.5" width="8" height="7" rx="3.5" {...common} {...soft} />
          <rect x="14.2" y="8.5" width="8" height="7" rx="3.5" {...common} />
          <path d="M9.8 12h4.4" {...common} />
        </>
      );
      break;
    case "tree":
      body = (
        <>
          <path d="M12 7.5 6.5 16M12 7.5l5.5 8.5" {...common} />
          <circle cx="12" cy="5.5" r="2.6" {...common} {...soft} />
          <circle cx="6" cy="18" r="2.6" {...common} />
          <circle cx="18" cy="18" r="2.6" {...common} />
        </>
      );
      break;
    case "graph":
      body = (
        <>
          <path d="M6.5 7.5 17 5.5M6 9l5 8.5M17.5 7.5l1 7M13.5 19l4-2.5" {...common} />
          <circle cx="5" cy="7.5" r="2.3" {...common} {...soft} />
          <circle cx="18.5" cy="5.3" r="2.3" {...common} />
          <circle cx="12" cy="19" r="2.3" {...common} />
          <circle cx="19" cy="16" r="2.3" {...common} />
        </>
      );
      break;
    case "grid":
      body = (
        <>
          <rect x="3.5" y="3.5" width="17" height="17" rx="2" {...common} />
          <path d="M9.2 3.5v17M14.8 3.5v17M3.5 9.2h17M3.5 14.8h17" {...common} strokeWidth={1.2} />
          <rect x="9.2" y="9.2" width="5.6" height="5.6" fill="currentColor" fillOpacity={0.35} />
        </>
      );
      break;
    case "boxes":
      body = (
        <>
          <rect x="3" y="3" width="18" height="18" rx="3" {...common} />
          <rect x="7" y="9" width="10" height="8.5" rx="2" {...common} {...soft} strokeDasharray="2.5 2" />
        </>
      );
      break;
    case "flow":
      body = (
        <>
          <circle cx="4.5" cy="12" r="2.4" {...common} {...soft} />
          <rect x="9.5" y="9" width="5" height="6" rx="1.3" {...common} />
          <circle cx="19.5" cy="12" r="2.4" {...common} />
          <path d="M7 12h2.3M14.7 12h2.3" {...common} />
        </>
      );
      break;
    case "note":
      body = <path d="M9 18h6m-5 3h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z" {...common} {...soft} />;
      break;
  }
  return (
    <svg viewBox="0 0 24 24" width={15} height={15} aria-hidden="true">
      {body}
    </svg>
  );
}

function PanelCard({ panel }: { panel: Panel }) {
  const { reduce } = useContext(SceneCtx);
  const kc = `var(--k-${panel.kind})`;
  const note = panel.kind === "note";
  return (
    <motion.section
      layout={reduce ? false : "position"}
      initial={reduce ? false : { opacity: 0, scale: 0.92, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.92, transition: { duration: 0.15 } }}
      transition={spring}
      style={{ "--kc": kc } as CSSProperties}
      className={cn(
        "relative max-w-full min-w-0 overflow-x-auto rounded-xl border bg-[color-mix(in_oklab,var(--elev)_82%,transparent)] p-2.5 shadow-[0_10px_30px_-18px_color-mix(in_oklab,var(--kc)_80%,transparent)] backdrop-blur-[2px] sm:p-3",
        "border-[color-mix(in_oklab,var(--kc)_32%,var(--line))]",
        note && "border-l-4 border-l-[var(--kc)] bg-[color-mix(in_oklab,var(--kc)_8%,var(--elev))]",
      )}
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-[linear-gradient(90deg,transparent,var(--kc),transparent)] opacity-70" />
      <h4 className="mb-2 flex items-center gap-1.5 font-mono text-[11.5px] font-semibold break-words text-muted">
        <span className="grid size-5 shrink-0 place-items-center rounded-md bg-[color-mix(in_oklab,var(--kc)_16%,transparent)] text-[var(--kc)]">
          <Illo kind={panel.kind} />
        </span>
        {panel.title ?? <span className="opacity-70">{KIND_LABEL[panel.kind]}</span>}
      </h4>
      {renderPanel(panel)}
    </motion.section>
  );
}

function renderPanel(p: Panel): ReactNode {
  switch (p.kind) {
    case "vars":
      return <Vars p={p} />;
    case "row":
      return <Row p={p} />;
    case "table":
      return <Table p={p} />;
    case "stack":
      return <Stack p={p} />;
    case "output":
      return <Output p={p} />;
    case "code":
      return <Code p={p} />;
    case "chain":
      return <Chain p={p} />;
    case "tree":
      return <Tree p={p} />;
    case "graph":
      return <Graph p={p} />;
    case "grid":
      return <Grid p={p} />;
    case "boxes":
      return <Boxes p={p} />;
    case "flow":
      return <Flow p={p} />;
    case "note":
      return <Note p={p} />;
  }
}

/* ───────────── Shared bits ───────────── */

const show = (v: Shown) => String(v);

/** Colour a value the way the code editor colours it: strings green, numbers orange, True/False/None like keywords. */
function valClass(v: Shown): string {
  if (typeof v === "number") return "tok-number";
  const s = v.trim();
  if (/^[rbfRBF]{0,2}(["']).*\1$/s.test(s)) return "tok-string";
  if (/^-?\d[\d_]*(\.\d+)?(e-?\d+)?$/.test(s)) return "tok-number";
  if (s === "True" || s === "False" || s === "None") return "tok-keyword";
  return "";
}

/** Animated text: a changed value drops in and the old one falls away. */
function Val({ v, plain }: { v: Shown; plain?: boolean }) {
  const { reduce } = useContext(SceneCtx);
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span
        key={show(v)}
        initial={reduce ? false : { opacity: 0, y: -10, scale: 1.35 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduce ? undefined : { opacity: 0, y: 10, scale: 0.8 }}
        transition={{ type: "spring", stiffness: 500, damping: 26 }}
        className={cn("inline-block whitespace-pre", !plain && valClass(v))}
      >
        {show(v)}
      </motion.span>
    </AnimatePresence>
  );
}

/** A ring that ripples out once when a highlighted cell lights up or changes. */
function Ping({ sig, tone }: { sig: string; tone: Tone | "none" }) {
  const { reduce } = useContext(SceneCtx);
  const color = RING[tone];
  if (reduce || !color) return null;
  return (
    <span
      key={sig}
      aria-hidden="true"
      // A spreading shadow (CSS), not a scale: transforms would make the panel scroll sideways.
      className="scene-ping pointer-events-none absolute inset-0 rounded-[inherit]"
      style={{ "--ping": color } as CSSProperties}
    />
  );
}

/** A stable colour per pointer name, so `i` keeps its colour from step to step. */
function ptrColor(name: string) {
  let h = 7;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) % 997;
  return `var(--p${h % 6})`;
}

const OBJ_COLORS = ["var(--p2)", "var(--p0)", "var(--p3)", "var(--p1)", "var(--p4)"];

/* ───────────── Panels ───────────── */

function Vars({ p }: { p: VarsPanel }) {
  const { reduce } = useContext(SceneCtx);
  const objIndex = (id: string) => (p.objects ?? []).findIndex((o) => o.id === id);
  return (
    <div className="flex flex-wrap items-start gap-4">
      <ul className="flex flex-col gap-2">
        <AnimatePresence initial={false}>
          {p.items.map((it) => {
            const oi = it.to ? objIndex(it.to) : -1;
            const oc = OBJ_COLORS[Math.max(0, oi) % OBJ_COLORS.length];
            const t = it.tone ?? "none";
            return (
              <motion.li
                key={it.name}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, x: -16, rotate: -4 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={bouncy}
                className="flex items-center gap-1.5"
                title={it.type ? `${it.name} is a ${it.type}` : undefined}
              >
                <span className="relative inline-flex items-center gap-1.5 rounded-md rounded-l-[12px] bg-[color-mix(in_oklab,var(--k-vars)_18%,var(--elev))] py-1 pr-2.5 pl-2 font-mono text-[13px] font-semibold text-ink ring-1 ring-[color-mix(in_oklab,var(--k-vars)_45%,transparent)]">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-[var(--k-vars)]" />
                  {it.name}
                </span>
                <Arrow color={it.to ? oc : t === "none" ? "var(--muted)" : RING[t] ?? "var(--muted)"} sig={`${it.to ?? show(it.value ?? "")}`} />
                {it.to ? (
                  <span className="rounded-md border-2 px-2 py-1 font-mono text-[12px] font-semibold" style={{ borderColor: oc, color: oc }}>
                    object {String.fromCharCode(65 + oi)}
                  </span>
                ) : (
                  <span className={cn("relative rounded-lg border px-2.5 py-1 font-mono text-[14px] transition-colors duration-300", TONE[t])}>
                    <Val v={it.value ?? ""} />
                    <Ping sig={`${t}|${show(it.value ?? "")}`} tone={t} />
                  </span>
                )}
                {it.type && <span className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[10.5px] text-muted">{it.type}</span>}
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
      {p.objects && p.objects.length > 0 && (
        <ul className="flex flex-col gap-2 border-l border-dashed border-line-2 pl-4">
          {p.objects.map((o, k) => {
            const oc = OBJ_COLORS[k % OBJ_COLORS.length];
            return (
              <motion.li
                key={o.id}
                initial={reduce ? false : { opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={bouncy}
                className="flex items-center gap-2"
              >
                <span className="grid size-5 place-items-center rounded-full font-mono text-[10.5px] font-bold text-white" style={{ background: oc }}>
                  {String.fromCharCode(65 + k)}
                </span>
                <span
                  className={cn("relative rounded-lg border-2 px-2.5 py-1 font-mono text-[14px]", o.tone ? TONE[o.tone] : "bg-elev text-ink")}
                  style={o.tone ? undefined : { borderColor: oc, boxShadow: `0 6px 16px -10px ${oc}` }}
                >
                  <Val v={o.value} />
                  <Ping sig={`${o.tone}|${show(o.value)}`} tone={o.tone ?? "none"} />
                </span>
                {o.type && <span className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[10.5px] text-muted">{o.type}</span>}
              </motion.li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/** A short arrow that redraws itself when what it points at changes. */
function Arrow({ color, sig, vertical }: { color: string; sig: string; vertical?: boolean }) {
  const { reduce } = useContext(SceneCtx);
  return (
    <svg width={vertical ? 12 : 22} height={vertical ? 18 : 12} viewBox={vertical ? "0 0 12 18" : "0 0 22 12"} aria-hidden="true" className="shrink-0 overflow-visible">
      <motion.path
        key={sig}
        d={vertical ? "M6 1v14M2 11l4 4 4-4" : "M1 6h18M15 2l4 4-4 4"}
        fill="none"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      />
    </svg>
  );
}

function Pointers({ names, layoutKey, reserve = true }: { names: string[]; layoutKey: string; reserve?: boolean }) {
  const { reduce } = useContext(SceneCtx);
  if (!reserve) return null;
  return (
    <div className="flex min-h-8 flex-col items-center gap-0.5">
      {names.map((name) => {
        const c = ptrColor(name);
        return (
          <motion.span
            key={name}
            layoutId={reduce ? undefined : `${layoutKey}-${name}`}
            transition={bouncy}
            className="flex flex-col items-center"
            style={{ color: c }}
          >
            <svg width="10" height="7" viewBox="0 0 10 7" aria-hidden="true">
              <path d="M5 0 10 7H0Z" fill="currentColor" />
            </svg>
            <span
              className="rounded-full px-1.5 font-mono text-[10.5px] leading-[16px] font-bold whitespace-nowrap"
              style={{ background: `color-mix(in oklab, ${c} 18%, transparent)`, boxShadow: `inset 0 0 0 1px color-mix(in oklab, ${c} 50%, transparent)` }}
            >
              {name}
            </span>
          </motion.span>
        );
      })}
    </div>
  );
}

function Row({ p }: { p: RowPanel }) {
  const { reduce } = useContext(SceneCtx);
  const idx = p.indexes ?? true;
  const ptrAt = (k: number) =>
    Object.entries(p.pointers ?? {})
      .filter(([, at]) => at === k)
      .map(([n]) => n);
  // A pointer past the end (e.g. "len" or an exclusive end) gets its own slot.
  const extra = Object.values(p.pointers ?? {}).some((at) => at >= p.cells.length);
  return (
    <div className="flex w-max gap-1 sm:gap-1.5">
      <AnimatePresence initial={false}>
        {p.cells.map((c, k) => {
          const t = toneOf(k, p);
          return (
            <motion.div
              key={p.keys ? p.keys[k] : k}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: -18, scale: 0.6 }}
              animate={{ opacity: 1, y: t === "hi" && !reduce ? -3 : 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.6 }}
              transition={bouncy}
              className="flex flex-col items-center gap-1"
            >
              <div
                title={`index ${k}: ${show(c)}`}
                className={cn(
                  "relative grid h-9 min-w-9 place-items-center rounded-lg border px-1 font-mono text-[13px] font-semibold transition-[background,border-color,box-shadow,opacity] duration-300 sm:h-11 sm:min-w-11 sm:px-1.5 sm:text-[15px]",
                  TONE[t],
                )}
              >
                <Val v={c} />
                <Ping sig={`${t}|${show(c)}`} tone={t} />
              </div>
              {idx && (
                <span className={cn("font-mono text-[10px] leading-none", t === "hi" ? "font-bold text-[var(--viz)]" : "text-muted")}>
                  {k}
                  {idx === "both" && <span className="block pt-0.5 opacity-70">{k - p.cells.length}</span>}
                </span>
              )}
              <Pointers names={ptrAt(k)} layoutKey={`${p.id}-ptr`} reserve={!!p.pointers} />
            </motion.div>
          );
        })}
      </AnimatePresence>
      {extra && (
        <div className="flex flex-col items-center gap-1">
          <div className="grid h-9 min-w-8 place-items-center rounded-lg border border-dashed border-line px-1 font-mono text-[11px] text-muted sm:h-11">end</div>
          {idx && <span className="font-mono text-[10px] leading-none text-muted">{p.cells.length}</span>}
          <Pointers names={Object.entries(p.pointers ?? {}).filter(([, at]) => at >= p.cells.length).map(([n]) => n)} layoutKey={`${p.id}-ptr`} />
        </div>
      )}
    </div>
  );
}

function Table({ p }: { p: TablePanel }) {
  const { reduce } = useContext(SceneCtx);
  return (
    <table className="font-mono text-[13.5px]">
      {p.head && (
        <thead>
          <tr className="text-left text-[11px] text-muted">
            <th className="pr-3 pb-1.5 font-semibold">{p.head[0]}</th>
            <th />
            <th className="pb-1.5 font-semibold">{p.head[1]}</th>
          </tr>
        </thead>
      )}
      <tbody>
        <AnimatePresence initial={false}>
          {p.rows.map((r) => {
            const t = r.tone ?? "none";
            return (
              <motion.tr
                key={show(r.k)}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 14 }}
                transition={bouncy}
              >
                <td className="py-0.5 pr-1.5">
                  <span
                    className={cn(
                      "relative inline-block rounded-md border px-2 py-0.5 font-semibold whitespace-nowrap transition-colors duration-300",
                      t === "none" ? "border-[color-mix(in_oklab,var(--k-table)_40%,transparent)] bg-[color-mix(in_oklab,var(--k-table)_12%,transparent)]" : TONE[t],
                    )}
                  >
                    <span className={valClass(r.k)}>{show(r.k)}</span>
                    <Ping sig={`${t}|${show(r.v)}`} tone={t} />
                  </span>
                </td>
                <td className="px-0.5 py-0.5">
                  <Arrow color="var(--k-table)" sig={show(r.v)} />
                </td>
                <td className="py-0.5 pl-1">
                  <Val v={r.v} />
                </td>
              </motion.tr>
            );
          })}
        </AnimatePresence>
      </tbody>
    </table>
  );
}

function Stack({ p }: { p: StackPanel }) {
  const { reduce } = useContext(SceneCtx);
  return (
    <div className="flex min-w-36 flex-col gap-1.5">
      <span className="text-center font-mono text-[10px] font-semibold tracking-wider text-[var(--k-stack)] uppercase">top ↓</span>
      <AnimatePresence initial={false}>
        {p.items.length === 0 && (
          <motion.span key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-lg border border-dashed border-line px-3 py-2 text-center text-xs text-muted">
            empty
          </motion.span>
        )}
        {p.items.map((it, k) => {
          const t = it.tone ?? (k === 0 ? "hi" : "none");
          return (
            <motion.div
              key={`${p.items.length - k}-${it.label}`}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: -34, rotate: -3 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -30, x: 24, rotate: 8, scale: 0.9 }}
              transition={bouncy}
              className={cn("relative rounded-lg border border-b-[3px] px-3 py-1.5 font-mono text-[13px] transition-colors duration-300", TONE[t])}
            >
              <div className="font-semibold">{it.label}</div>
              {it.detail && <div className="text-[11.5px] text-muted">{it.detail}</div>}
              <Ping sig={`${t}|${it.label}|${it.detail ?? ""}`} tone={t} />
            </motion.div>
          );
        })}
      </AnimatePresence>
      <div className="h-1.5 rounded-full bg-[linear-gradient(90deg,transparent,var(--k-stack),transparent)] opacity-60" />
    </div>
  );
}

/** Prints a new line one character at a time. */
function TypeLine({ text }: { text: string }) {
  const { reduce } = useContext(SceneCtx);
  const [n, setN] = useState(reduce ? text.length : 0);
  useEffect(() => {
    if (reduce) return setN(text.length);
    setN(0);
    const step = Math.max(1, Math.ceil(text.length / 30));
    const t = setInterval(() => setN((k) => (k >= text.length ? (clearInterval(t), k) : k + step)), 22);
    return () => clearInterval(t);
  }, [text, reduce]);
  return <>{text.slice(0, n) || " "}</>;
}

function Output({ p }: { p: OutputPanel }) {
  const seen = useRef(p.lines.length);
  const prev = seen.current;
  useEffect(() => {
    seen.current = p.lines.length;
  }, [p.lines.length]);
  return (
    <div className="min-w-44 overflow-hidden rounded-lg border border-[color-mix(in_oklab,var(--k-output)_30%,var(--line))] bg-[#0a0f1a] text-[#d7e3f4]">
      <div className="flex items-center gap-1 border-b border-white/10 px-2 py-1.5" aria-hidden="true">
        <span className="size-2 rounded-full bg-[#ff6b5f]" />
        <span className="size-2 rounded-full bg-[#febc2e]" />
        <span className="size-2 rounded-full bg-[#28c840]" />
      </div>
      <pre className="min-h-10 px-3 py-2 font-mono text-[13px] leading-relaxed">
        {p.lines.length === 0 ? (
          <span className="text-white/40">(nothing yet)</span>
        ) : (
          p.lines.map((l, k) => (
            <div key={k} className="flex">
              <span aria-hidden="true" className="mr-2 text-[#4ade80] select-none">›</span>
              <span>{k >= prev ? <TypeLine text={l} /> : l || " "}</span>
            </div>
          ))
        )}
        <span aria-hidden="true" className="ml-4 inline-block h-3.5 w-1.5 translate-y-0.5 bg-[#4ade80] [animation:pp-blink_1s_steps(1)_infinite]" />
      </pre>
    </div>
  );
}

const CODE_LH = 22;

function Code({ p }: { p: CodePanel }) {
  const { reduce, jump } = useContext(SceneCtx);
  const lines = useMemo(() => tokenLines(p.code.replace(/\n$/, "")), [p.code]);
  const goTo = useContext(JumpCtx);
  return (
    <pre className="relative font-mono text-[13px]" style={{ lineHeight: `${CODE_LH}px` }}>
      {p.line && (
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 rounded-md bg-[color-mix(in_oklab,var(--viz)_22%,transparent)] shadow-[inset_3px_0_0_var(--viz)]"
          style={{ height: CODE_LH }}
          initial={false}
          animate={{ y: (p.line - 1) * CODE_LH }}
          transition={reduce ? { duration: 0 } : bouncy}
        />
      )}
      {lines.map((toks, k) => {
        const n = k + 1;
        const now = p.line === n;
        const target = now ? null : jump(p.id, n);
        return (
          <div
            key={k}
            onClick={target !== null ? () => goTo(target) : undefined}
            title={target !== null ? `Jump to step ${target + 1}` : undefined}
            className={cn(
              "relative flex rounded-md pr-3 transition-colors duration-200",
              !now && p.marks?.includes(n) && "bg-surface-2",
              target !== null && "cursor-pointer hover:bg-surface-2",
            )}
          >
            <span className={cn("w-7 shrink-0 pr-2 text-right select-none", now ? "font-bold text-[var(--viz)]" : "text-muted/60")}>{now ? "▶" : n}</span>
            <span className={cn("whitespace-pre", now ? "text-ink" : "text-ink-2")}>
              {toks.length === 0
                ? " "
                : toks.map((t, j) => (
                    <span key={j} className={t.cls}>
                      {t.text}
                    </span>
                  ))}
            </span>
          </div>
        );
      })}
    </pre>
  );
}

function Chain({ p }: { p: ChainPanel }) {
  const { reduce } = useContext(SceneCtx);
  const ptrAt = (k: number) =>
    Object.entries(p.pointers ?? {})
      .filter(([, at]) => at === k)
      .map(([n]) => n);
  const noneAt = p.nodes.length;
  return (
    <div className="relative">
      <div className="flex items-start">
        <AnimatePresence initial={false}>
          {p.nodes.map((n, k) => {
            const t = n.tone ?? "none";
            return (
              <motion.div
                key={n.key ?? k}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.5, y: -12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.5, y: 12 }}
                transition={bouncy}
                className="flex items-start"
              >
                <div className="flex flex-col items-center gap-1">
                  <div className={cn("relative flex h-11 items-stretch rounded-lg border font-mono transition-colors duration-300", TONE[t])}>
                    {p.doubly && <span className="grid w-3 place-items-center border-r border-current/20 text-[9px] opacity-50">·</span>}
                    <span className="grid min-w-9 place-items-center px-2 text-[15px] font-semibold">
                      <Val v={n.v} />
                    </span>
                    <span className="grid w-3.5 place-items-center border-l border-current/20">
                      <span className="size-1.5 rounded-full bg-[var(--k-chain)]" />
                    </span>
                    <Ping sig={`${t}|${show(n.v)}`} tone={t} />
                  </div>
                  <Pointers names={ptrAt(k)} layoutKey={`${p.id}-ptr`} reserve={!!p.pointers} />
                </div>
                {(k < p.nodes.length - 1 || p.none !== false) && (
                  <span className="flex h-11 w-7 items-center justify-center">
                    {p.doubly ? (
                      <span className="text-[var(--k-chain)]">⇄</span>
                    ) : (
                      <Arrow color="var(--k-chain)" sig={`${n.key ?? k}->${show(p.nodes[k + 1]?.v ?? "None")}`} />
                    )}
                  </span>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
        {p.none !== false && p.cycleTo === undefined && (
          <div className="flex flex-col items-center gap-1">
            <span className="grid h-11 place-items-center font-mono text-[12px] text-muted">
              <span className="rounded-md border border-dashed border-line-2 px-1.5 py-0.5">None</span>
            </span>
            <Pointers names={ptrAt(noneAt)} layoutKey={`${p.id}-ptr`} reserve={!!p.pointers} />
          </div>
        )}
        {p.cycleTo !== undefined && (
          <span className="grid h-11 place-items-center font-mono text-[12px] font-semibold text-[var(--k-chain)]">↩ back to {show(p.nodes[p.cycleTo]?.v ?? "?")}</span>
        )}
      </div>
    </div>
  );
}

const SVG_FILL: Record<string, string> = {
  none: "var(--elev)",
  hi: "color-mix(in oklab, var(--viz) 38%, var(--elev))",
  ok: "color-mix(in oklab, var(--success) 32%, var(--elev))",
  bad: "color-mix(in oklab, var(--danger) 32%, var(--elev))",
  dim: "var(--elev)",
};
const SVG_STROKE: Record<string, string> = { none: "var(--line-2)", hi: "var(--viz)", ok: "var(--success)", bad: "var(--danger)", dim: "var(--line)" };

/** One round node for trees and graphs: pops in, changes colour smoothly, and pulses while highlighted. */
function SvgNode({ x, y, r, tone, children }: { x: number; y: number; r: number; tone: Tone | "none"; children: ReactNode }) {
  const { reduce } = useContext(SceneCtx);
  return (
    <motion.g
      initial={reduce ? false : { opacity: 0, scale: 0.3 }}
      animate={{ opacity: tone === "dim" ? 0.4 : 1, scale: 1 }}
      transition={bouncy}
      style={{ originX: `${x}px`, originY: `${y}px`, transformBox: "view-box" }}
    >
      {tone === "hi" && !reduce && (
        <motion.circle
          cx={x}
          cy={y}
          fill="none"
          stroke="var(--viz)"
          strokeWidth={2}
          initial={{ r, opacity: 0.6 }}
          animate={{ r: r + 9, opacity: 0 }}
          transition={{ duration: 1.3, repeat: Infinity, ease: "easeOut" }}
        />
      )}
      <motion.circle
        cx={x}
        cy={y}
        r={r}
        initial={false}
        animate={{ fill: SVG_FILL[tone], stroke: SVG_STROKE[tone] }}
        transition={{ duration: 0.3 }}
        strokeWidth={tone === "none" || tone === "dim" ? 2 : 2.5}
      />
      {children}
    </motion.g>
  );
}

/** Heap-order tree drawn in SVG. */
function Tree({ p }: { p: TreePanel }) {
  const { reduce } = useContext(SceneCtx);
  const depth = Math.max(1, Math.floor(Math.log2(p.nodes.length)) + 1);
  const W = Math.max(220, 2 ** (depth - 1) * 52);
  const H = depth * 62 + 10;
  const pos = (i: number) => {
    const d = Math.floor(Math.log2(i + 1));
    const k = i + 1 - 2 ** d;
    return { x: ((k + 0.5) / 2 ** d) * W, y: 26 + d * 62 };
  };
  const live = (i: number) => i < p.nodes.length && p.nodes[i] !== null && p.nodes[i] !== undefined;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="max-w-full overflow-visible" role="img" aria-label="Tree diagram">
      {p.nodes.map((_, i) => {
        if (!live(i) || i === 0) return null;
        const parent = Math.floor((i - 1) / 2);
        if (!live(parent)) return null;
        const a = pos(parent);
        const b = pos(i);
        const t = toneOf(i, p);
        const lit = t === "hi" || t === "ok";
        return (
          <motion.line
            key={`e${i}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            initial={reduce ? false : { pathLength: 0 }}
            animate={{ pathLength: 1, stroke: lit ? SVG_STROKE[t] : "var(--line-2)" }}
            transition={{ duration: 0.4 }}
            strokeWidth={lit ? 3 : 2}
            strokeLinecap="round"
          />
        );
      })}
      {p.nodes.map((v, i) => {
        if (!live(i)) return null;
        const { x, y } = pos(i);
        const t = toneOf(i, p);
        return (
          <SvgNode key={`n${i}`} x={x} y={y} r={18} tone={t}>
            <text x={x} y={y + 5} textAnchor="middle" fontFamily="JetBrains Mono Variable, monospace" fontSize={String(v).length > 3 ? 11 : 14} fontWeight={600} fill="var(--ink)">
              {String(v)}
            </text>
            {p.labels?.[i] && (
              <text
                x={x}
                y={y + 33}
                textAnchor="middle"
                fontFamily="JetBrains Mono Variable, monospace"
                fontSize={10.5}
                fill="var(--viz)"
                fontWeight={700}
                paintOrder="stroke"
                stroke="var(--code-bg)"
                strokeWidth={3}
              >
                {p.labels[i]}
              </text>
            )}
          </SvgNode>
        );
      })}
    </svg>
  );
}

function Graph({ p }: { p: GraphPanel }) {
  const { reduce } = useContext(SceneCtx);
  const W = 300;
  const H = 200;
  const at = (id: string) => {
    const n = p.nodes.find((x) => x.id === id)!;
    return { x: 22 + (n.x / 100) * (W - 44), y: 22 + (n.y / 100) * (H - 44) };
  };
  const mk = `arrow-${p.id}`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="max-w-full overflow-visible" role="img" aria-label="Graph diagram">
      <defs>
        {(["none", "hi", "ok", "bad", "dim"] as const).map((t) => (
          <marker key={t} id={`${mk}-${t}`} viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto-start-reverse">
            <path d="M0 0 10 5 0 10z" fill={SVG_STROKE[t]} />
          </marker>
        ))}
      </defs>
      {p.edges.map((e, k) => {
        const a = at(e.a);
        const b = at(e.b);
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        const r = 17;
        const x1 = a.x + (dx / len) * r;
        const y1 = a.y + (dy / len) * r;
        const x2 = b.x - (dx / len) * (r + (p.directed ? 2 : 0));
        const y2 = b.y - (dy / len) * (r + (p.directed ? 2 : 0));
        const t = e.tone ?? "none";
        const lit = t === "hi" || t === "ok";
        return (
          <g key={k} opacity={t === "dim" ? 0.35 : 1} style={{ transition: "opacity .3s" }}>
            {lit && <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={SVG_STROKE[t]} strokeOpacity={0.25} strokeWidth={8} strokeLinecap="round" />}
            <motion.line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.45, delay: reduce ? 0 : k * 0.03 }}
              stroke={SVG_STROKE[t]}
              strokeWidth={lit ? 3.5 : 2}
              strokeLinecap="round"
              className={t === "hi" && !reduce ? "scene-dash" : undefined}
              markerEnd={p.directed ? `url(#${mk}-${t})` : undefined}
              style={{ transition: "stroke .3s" }}
            />
            {e.w !== undefined && (
              <g>
                <rect
                  x={(a.x + b.x) / 2 + (dy / len) * 10 - 9}
                  y={(a.y + b.y) / 2 - (dx / len) * 10 - 7}
                  width={18}
                  height={14}
                  rx={4}
                  fill="var(--code-bg)"
                  stroke={t === "none" ? "var(--line)" : SVG_STROKE[t]}
                />
                <text
                  x={(a.x + b.x) / 2 + (dy / len) * 10}
                  y={(a.y + b.y) / 2 - (dx / len) * 10 + 4}
                  textAnchor="middle"
                  fontSize={10.5}
                  fontWeight={700}
                  fontFamily="JetBrains Mono Variable, monospace"
                  fill={t === "none" ? "var(--muted)" : SVG_STROKE[t]}
                >
                  {String(e.w)}
                </text>
              </g>
            )}
          </g>
        );
      })}
      {p.nodes.map((n) => {
        const { x, y } = at(n.id);
        const t = n.tone ?? "none";
        return (
          <SvgNode key={n.id} x={x} y={y} r={16} tone={t}>
            <text x={x} y={y + 4.5} textAnchor="middle" fontSize={13} fontWeight={600} fontFamily="JetBrains Mono Variable, monospace" fill="var(--ink)">
              {n.id}
            </text>
            {n.label && (
              <text
                x={n.side === "left" ? x - 21 : n.side === "right" ? x + 21 : x}
                y={n.side === "above" ? y - 23 : n.side === "left" || n.side === "right" ? y + 4 : y + 30}
                textAnchor={n.side === "left" ? "end" : n.side === "right" ? "start" : "middle"}
                fontSize={10.5}
                fontWeight={700}
                fontFamily="JetBrains Mono Variable, monospace"
                fill="var(--viz)"
                paintOrder="stroke"
                stroke="var(--code-bg)"
                strokeWidth={3}
              >
                {n.label}
              </text>
            )}
          </SvgNode>
        );
      })}
    </svg>
  );
}

function Grid({ p }: { p: GridPanel }) {
  const { reduce } = useContext(SceneCtx);
  const has = (list: [number, number][] | undefined, r: number, c: number) => !!list?.some(([a, b]) => a === r && b === c);
  const tone = (r: number, c: number): Tone | "none" =>
    has(p.bad, r, c) ? "bad" : has(p.ok, r, c) ? "ok" : has(p.hi, r, c) ? "hi" : has(p.dim, r, c) ? "dim" : "none";
  return (
    <table className="border-separate border-spacing-1 font-mono text-[13px]">
      {p.colLabels && (
        <thead>
          <tr>
            {p.rowLabels && <th />}
            {p.colLabels.map((c, k) => (
              <th key={k} className="px-1 text-[10.5px] font-semibold text-[var(--k-grid)]">
                {show(c)}
              </th>
            ))}
          </tr>
        </thead>
      )}
      <tbody>
        {p.cells.map((row, r) => (
          <tr key={r}>
            {p.rowLabels && <th className="pr-1 text-right text-[10.5px] font-semibold text-[var(--k-grid)]">{show(p.rowLabels[r])}</th>}
            {row.map((v, c) => {
              const t = tone(r, c);
              return (
                <td key={c} className={cn("relative h-9 min-w-9 rounded-md border px-1.5 text-center font-semibold transition-[background,border-color,box-shadow,opacity] duration-300", TONE[t])}>
                  <motion.span
                    key={`${t}|${show(v)}`}
                    initial={reduce || t === "none" ? false : { scale: 1.35 }}
                    animate={{ scale: 1 }}
                    transition={bouncy}
                    className={cn("inline-block", valClass(v))}
                  >
                    {show(v)}
                  </motion.span>
                  <Ping sig={`${t}|${show(v)}`} tone={t} />
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const BOX_TONE: Record<Tone | "none", string> = {
  none: "border-[color-mix(in_oklab,var(--k-boxes)_40%,var(--line-2))] bg-[color-mix(in_oklab,var(--k-boxes)_6%,transparent)]",
  hi: "border-[var(--viz)] bg-[color-mix(in_oklab,var(--viz)_14%,transparent)] shadow-[0_8px_24px_-14px_var(--viz)]",
  ok: "border-success/70 bg-success/10",
  bad: "border-danger/70 bg-danger/10",
  dim: "border-line opacity-45",
};

function BoxView({ b, depth }: { b: Box; depth: number }) {
  const { reduce } = useContext(SceneCtx);
  return (
    <motion.div
      layout={reduce ? false : "position"}
      initial={reduce ? false : { opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={bouncy}
      className={cn("min-w-0 rounded-xl border-2 p-2.5 transition-colors duration-300", BOX_TONE[b.tone ?? "none"], depth > 0 && "border-dashed")}
    >
      <div className={cn("mb-1.5 font-mono text-[11.5px] font-semibold", b.tone === "hi" ? "text-[var(--viz)]" : "text-[var(--k-boxes)]")}>{b.label}</div>
      {b.items && b.items.length > 0 && (
        <ul className="mb-1 space-y-0.5 font-mono text-[13px] text-ink">
          {b.items.map((t, k) => (
            <li key={k} className="whitespace-pre">
              {t}
            </li>
          ))}
        </ul>
      )}
      {b.children && b.children.length > 0 && (
        <div className="mt-1.5 flex flex-wrap gap-2">
          {b.children.map((c, k) => (
            <BoxView key={k} b={c} depth={depth + 1} />
          ))}
        </div>
      )}
    </motion.div>
  );
}

function Boxes({ p }: { p: BoxesPanel }) {
  return (
    <div className="flex flex-wrap items-start gap-2.5">
      {p.boxes.map((b, k) => (
        <BoxView key={k} b={b} depth={0} />
      ))}
    </div>
  );
}

/** The link between two flow steps; a dot runs along it when the next step is the live one. */
function FlowLink({ live, col }: { live: boolean; col: boolean }) {
  const { reduce } = useContext(SceneCtx);
  return (
    <span className={cn("relative flex shrink-0 items-center", col ? "h-6 w-3 flex-col" : "h-3 w-7")} aria-hidden="true">
      <span className={cn("absolute rounded-full", col ? "inset-y-0 left-1/2 w-0.5 -translate-x-1/2" : "inset-x-0 top-1/2 h-0.5 -translate-y-1/2", live ? "bg-[var(--viz)]" : "bg-[var(--k-flow)] opacity-60")} />
      <span
        className={cn("absolute size-0 border-transparent", col ? "-bottom-0.5 left-1/2 -translate-x-1/2 border-x-4 border-t-[6px]" : "top-1/2 -right-0.5 -translate-y-1/2 border-y-4 border-l-[6px]")}
        style={col ? { borderTopColor: live ? "var(--viz)" : "var(--k-flow)" } : { borderLeftColor: live ? "var(--viz)" : "var(--k-flow)" }}
      />
      {live && !reduce && (
        <motion.span
          className="absolute size-2 rounded-full bg-[var(--viz)] shadow-[0_0_8px_var(--viz)]"
          style={col ? { left: "50%", marginLeft: -4 } : { top: "50%", marginTop: -4 }}
          initial={col ? { top: "-10%" } : { left: "-10%" }}
          animate={col ? { top: "80%" } : { left: "80%" }}
          transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
    </span>
  );
}

function Flow({ p }: { p: FlowPanel }) {
  const { reduce } = useContext(SceneCtx);
  const col = p.dir === "col";
  return (
    <div className={cn("flex items-center gap-1.5", col ? "flex-col" : "flex-wrap justify-center")}>
      {p.steps.map((s, k) => {
        const t = s.tone ?? "none";
        return (
          <Fragment key={k}>
            {k > 0 && <FlowLink live={t === "hi"} col={col} />}
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: t === "hi" && !reduce ? 1.05 : 1 }}
              transition={{ ...bouncy, delay: reduce ? 0 : k * 0.05 }}
              className={cn("relative rounded-lg border px-3 py-1.5 text-center transition-colors duration-300", TONE[t])}
            >
              <div className="font-mono text-[13px] font-semibold whitespace-pre">{s.label}</div>
              {s.sub && <div className="text-[11.5px] text-muted">{s.sub}</div>}
              <Ping sig={`${t}|${s.label}`} tone={t} />
            </motion.div>
          </Fragment>
        );
      })}
    </div>
  );
}

function Note({ p }: { p: NotePanel }) {
  return (
    <p className={cn("max-w-72 text-[13.5px] leading-relaxed", p.tone === "bad" ? "text-danger" : p.tone === "ok" ? "text-success" : "text-ink-2")}>
      <Rich text={p.text} />
    </p>
  );
}
