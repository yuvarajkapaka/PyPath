import { useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { TraceData, TraceFrame, TraceStep, TraceValue } from "@/python/protocol";
import type { FriendlyError } from "@/python/friendlyErrors";
import { ValueView, typeLabel, valueKey } from "./ValueView";
import { changeSummary, kindOf, questionAt, sharedObjects, type Question, type Shared } from "./insights";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Segmented } from "@/components/ui/Segmented";
import { softSpring, spring } from "@/lib/motion";
import { cn } from "@/lib/cn";
import { Illo, Ping } from "@/components/visual/fx";

const SPEEDS = { slow: 1100, normal: 650, fast: 300 } as const;
type Speed = keyof typeof SPEEDS;

const isCallable = (v: TraceValue) => v.t === "function" || v.t === "type" || v.t === "builtin_function_or_method";

/** What changed in each frame since the previous step: "new" or "changed" per variable name. */
function diffFrames(step: TraceStep, prev: TraceStep | undefined) {
  return step.stack.map((f, i) => {
    const before = prev?.stack[i];
    const same = before && before.name === f.name;
    const marks: Record<string, "new" | "changed"> = {};
    for (const [k, v] of Object.entries(f.vars)) {
      if (!same || !(k in before.vars)) {
        if (prev) marks[k] = "new";
      } else if (valueKey(before.vars[k]) !== valueKey(v)) marks[k] = "changed";
    }
    return marks;
  });
}

function frameTitle(f: TraceFrame) {
  return f.name === "<module>" ? "Global variables" : `${f.name}()`;
}

/**
 * Step-by-step player for a recorded run: Prev / Next / Play, a scrubber,
 * the variables in every frame (changes glow), and the output printed so far.
 */
export function TracePlayer({
  trace,
  error,
  index,
  onIndex,
  onExit,
  codeLines,
  maxHeight = 560,
  aside,
  code,
  tone,
}: {
  trace: TraceData;
  error: FriendlyError | null;
  index: number;
  onIndex: (i: number) => void;
  onExit: () => void;
  codeLines: string[];
  maxHeight?: number;
  /** Extra view shown above the variables (the DSA data-structure picture). */
  aside?: ReactNode;
  /** The code with the running line marked, between the controls and the variables (when no editor shows it). */
  code?: ReactNode;
  /** Accent: blue for lessons, violet for DSA (default: violet when there is a structure view). */
  tone?: "lesson" | "dsa";
}) {
  const reduce = !!useReducedMotion();
  const dsa = (tone ?? (aside ? "dsa" : "lesson")) === "dsa";
  const [touched, setTouched] = useState(false);
  const steps = trace.steps;
  const n = steps.length;
  const step = steps[Math.min(index, n - 1)];
  const prev = index > 0 ? steps[index - 1] : undefined;
  const last = index === n - 1;
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<Speed>("normal");
  const [predict, setPredict] = useState(false);
  /** Predict mode: the option picked at each step. */
  const [picked, setPicked] = useState<Record<number, string>>({});
  const rootRef = useRef<HTMLElement>(null);
  const marks = useMemo(() => diffFrames(step, prev), [step, prev]);
  const shared = useMemo(() => sharedObjects(step), [step]);
  const question = useMemo(() => (predict ? questionAt(steps, index) : null), [predict, steps, index]);
  const pending = question !== null && picked[index] === undefined;
  const asked = Object.keys(picked).length;
  const right = Object.entries(picked).filter(([i, v]) => questionAt(steps, Number(i))?.answer === v).length;

  // Inside a scrolling side panel, keep the growing player's bottom in view (never pushing its top out).
  useEffect(() => {
    const el = rootRef.current;
    const panel = el && scrollParent(el);
    if (!el || !panel) return;
    const id = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const pr = panel.getBoundingClientRect();
      const d = Math.min(r.bottom - pr.bottom + 8, r.top - pr.top - 8);
      if (d > 0) panel.scrollBy({ top: d, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    });
    return () => cancelAnimationFrame(id);
  }, [index]);

  // Focus the player so the arrow keys work straight away, and bring it into view
  // (inside the lesson's scrollable side panel, or the page on phones).
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    el.focus({ preventScroll: true });
    const t = setTimeout(() => revealPlayer(el), 260);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!playing) return;
    if (index >= n - 1 || pending) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => onIndex(index + 1), SPEEDS[speed]);
    return () => clearTimeout(t);
  }, [playing, index, n, speed, onIndex, pending]);

  // Predict mode holds the player on a question until it's answered.
  const go = (i: number) => {
    setTouched(true);
    if (i > index && pending) return;
    onIndex(Math.max(0, Math.min(n - 1, i)));
  };
  function answer(opt: string) {
    if (!pending) return;
    setPicked((p) => ({ ...p, [index]: opt }));
  }
  function togglePlay() {
    setTouched(true);
    if (!playing && last) onIndex(0);
    setPlaying((p) => !p);
  }
  function onKey(e: KeyboardEvent) {
    if ((e.target as HTMLElement).tagName === "INPUT") return;
    const k = e.key;
    if (k === "ArrowRight") go(index + 1);
    else if (k === "ArrowLeft") go(index - 1);
    else if (k === "Home") go(0);
    else if (k === "End") go(n - 1);
    else if (k === " " || k === "k") togglePlay();
    else if (k === "Escape") onExit();
    else if (pending && question && /^[1-4]$/.test(k) && question.options[Number(k) - 1] !== undefined) answer(question.options[Number(k) - 1]);
    else return;
    e.preventDefault();
  }

  const top = step.stack[step.stack.length - 1];
  const finished = last && step.event === "return" && top?.name === "<module>";
  const desc = describe(step, codeLines, finished, error);
  const changed = finished ? "" : changeSummary(step, prev);
  const printed = trace.output.slice(0, step.out);
  const newlyPrinted = prev ? trace.output.slice(prev.out, step.out) : "";

  return (
    <section
      ref={rootRef}
      tabIndex={-1}
      onKeyDown={onKey}
      aria-label="Visualizer: step through your code"
      style={{ "--viz": dsa ? "var(--dsa)" : "var(--primary-2)" } as CSSProperties}
      className="scene glass @container flex min-w-0 flex-col overflow-hidden rounded-[var(--radius-card)] border border-[color-mix(in_oklab,var(--viz)_30%,var(--line))] shadow-[0_18px_50px_-28px_color-mix(in_oklab,var(--viz)_65%,transparent)] outline-none"
    >
      {/* header */}
      <header className="flex items-center gap-2 border-b border-line bg-[linear-gradient(90deg,color-mix(in_oklab,var(--viz)_14%,transparent),transparent_65%)] px-3 py-2">
        <span className="grid size-7 place-items-center rounded-lg bg-[linear-gradient(135deg,var(--viz),color-mix(in_oklab,var(--viz)_55%,var(--k-vars)))] text-white shadow-[0_4px_12px_-4px_var(--viz)]">
          <Icon name="eye" size={15} />
        </span>
        <h3 className="text-sm font-semibold text-ink">Visualize</h3>
        <span className="rounded-full bg-surface-2 px-2 py-0.5 font-mono text-[11px] whitespace-nowrap text-muted tabular-nums">
          step <span className="font-semibold text-[var(--viz)]">{index + 1}</span> / {n}
        </span>
        {predict && asked > 0 && (
          <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap text-accent-ink tabular-nums">
            {right}/{asked} right
          </span>
        )}
        <button
          type="button"
          onClick={onExit}
          aria-label="Back to editing"
          title="Back to editing (Esc)"
          className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium whitespace-nowrap text-muted transition-colors hover:bg-surface-2 hover:text-ink"
        >
          <Icon name="x" size={13} /> <span className="hidden sm:inline">Back to editing</span>
        </button>
      </header>

      {/* controls */}
      <div className="space-y-2.5 border-b border-line px-3 py-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <CtrlButton icon="prev" label="First step" onClick={() => go(0)} disabled={index === 0} roomy />
          <CtrlButton icon="arrowLeft" label="Previous step" onClick={() => go(index - 1)} disabled={index === 0} />
          <motion.button
            type="button"
            onClick={togglePlay}
            whileTap={{ scale: 0.92 }}
            transition={spring}
            aria-label={playing ? "Pause" : last ? "Play again from the start" : "Play"}
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-xl bg-[linear-gradient(180deg,color-mix(in_oklab,var(--viz)_80%,white),var(--viz))] px-3.5 text-sm font-semibold text-white shadow-[0_8px_20px_-10px_var(--viz)]",
              !touched && !reduce && "scene-pulse",
            )}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={playing ? "pause" : "play"}
                initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.6, rotate: 30 }}
                transition={{ duration: 0.14 }}
                className="inline-flex"
              >
                <Icon name={playing ? "pause" : "play"} size={14} strokeWidth={playing ? 3 : 2} />
              </motion.span>
            </AnimatePresence>
            {playing ? "Pause" : last ? "Replay" : "Play"}
          </motion.button>
          <CtrlButton icon="arrowRight" label={pending ? "Answer the question first" : "Next step"} onClick={() => go(index + 1)} disabled={last || pending} primary />
          <CtrlButton icon="skip" label="Last step" onClick={() => go(n - 1)} disabled={last || pending} roomy />
          <button
            type="button"
            aria-pressed={predict}
            onClick={() => {
              setPredict((p) => !p);
              setPlaying(false);
            }}
            title="Guess each new value before the line runs"
            aria-label="Predict mode: guess each new value before the line runs"
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-semibold transition-colors",
              predict ? "border-accent/50 bg-accent/15 text-accent-ink" : "border-line bg-surface text-ink-2 hover:bg-surface-2 hover:text-ink",
            )}
          >
            <Icon name="bulb" size={14} /> <span className="hidden @xs:inline">Predict</span>
          </button>
          <Segmented
            label="Speed"
            layoutId="viz-speed"
            value={speed}
            onChange={setSpeed}
            className="ml-auto text-xs [&>button]:px-2 [&>button]:py-1 [&>button]:text-xs"
            options={[
              { value: "slow", label: "Slow" },
              { value: "normal", label: "1×" },
              { value: "fast", label: "Fast" },
            ]}
          />
        </div>
        <Scrubber
          trace={trace}
          index={index}
          error={!!error}
          onChange={(i) => {
            setPlaying(false);
            go(i);
          }}
          valueText={`Step ${index + 1} of ${n}: ${desc.text}`}
        />
      </div>

      {code && <div className="border-b border-line">{code}</div>}

      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-3" style={{ maxHeight }}>
        {/* what's happening */}
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className={cn(
              "flex items-start gap-2.5 rounded-xl border px-3 py-2",
              desc.tone === "error"
                ? "border-danger/30 bg-danger/[0.07]"
                : desc.tone === "done"
                  ? "border-success/30 bg-success/[0.07]"
                  : "border-[color-mix(in_oklab,var(--viz)_35%,transparent)] bg-[color-mix(in_oklab,var(--viz)_7%,transparent)]",
            )}
          >
            <motion.span
              initial={reduce ? false : { scale: 0.4, rotate: -25 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 520, damping: 18 }}
              className={cn(
                "mt-0.5 grid size-6 shrink-0 place-items-center rounded-md",
                desc.tone === "error" ? "bg-danger/15 text-danger" : desc.tone === "done" ? "bg-success/15 text-success" : "bg-[var(--viz)] text-white",
              )}
            >
              <Icon name={desc.icon} size={14} strokeWidth={desc.icon === "check" ? 3 : 2} />
            </motion.span>
            <div className="min-w-0 text-sm">
              <p className="font-medium text-ink">{desc.text}</p>
              {desc.code && <p className="mt-0.5 truncate font-mono text-[12.5px] whitespace-pre text-ink-2">{desc.code}</p>}
              {desc.extra && <p className="mt-1 text-[13px] leading-snug text-ink-2">{desc.extra}</p>}
              {changed && prev && (
                <p className="mt-1 text-[12.5px] leading-snug text-muted">
                  Line {prev.line} did: <span className="font-mono text-ink-2">{changed}</span>
                </p>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
        <p className="sr-only" aria-live={playing ? "off" : "polite"}>
          Step {index + 1} of {n}. {desc.text}
        </p>

        {question && (
          <PredictCard key={index} q={question} code={codeLines[question.line - 1]?.trim() ?? ""} picked={picked[index]} onPick={answer} />
        )}

        {aside}

        {/* frames */}
        <div className="space-y-2.5">
          <AnimatePresence initial={false} mode="popLayout">
            {step.stack.map((f, fi) => (
              <FrameCard
                key={`${fi}-${f.name}`}
                frame={f}
                marks={marks[fi]}
                shared={shared[fi]}
                active={fi === step.stack.length - 1}
                stepIndex={index}
                ret={step.event === "return" && fi === step.stack.length - 1 && f.name !== "<module>" ? step.ret : undefined}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* printed so far */}
        <div className="overflow-hidden rounded-xl border border-[color-mix(in_oklab,var(--k-output)_30%,var(--line))] bg-[#0f0e0d] text-[#ece5d8]">
          <p className="flex items-center gap-1.5 border-b border-white/10 px-3 py-1.5 text-[11px] font-semibold tracking-wider text-white/55 uppercase">
            <span className="mr-1 flex gap-1" aria-hidden="true">
              <span className="size-2 rounded-full bg-[#ff6b5f]" />
              <span className="size-2 rounded-full bg-[#febc2e]" />
              <span className="size-2 rounded-full bg-[#28c840]" />
            </span>
            Printed so far
          </p>
          <pre className="max-h-40 overflow-auto px-3 py-2 font-mono text-[12.5px] leading-[1.6] whitespace-pre-wrap">
            {printed ? (
              <>
                {printed.slice(0, printed.length - newlyPrinted.length)}
                {newlyPrinted && (
                  <motion.span
                    key={index}
                    className="rounded-sm text-[#a5cc8c]"
                    initial={reduce ? false : { opacity: 0, backgroundColor: "rgba(74,222,128,0.28)" }}
                    animate={{ opacity: 1, backgroundColor: "rgba(74,222,128,0)" }}
                    transition={{ duration: 0.9 }}
                  >
                    {newlyPrinted}
                  </motion.span>
                )}
              </>
            ) : (
              <span className="text-white/40">Nothing printed yet.</span>
            )}
            <span aria-hidden="true" className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-[#a5cc8c] [animation:pp-blink_1s_steps(1)_infinite]" />
          </pre>
        </div>

        {trace.truncated && last && (
          <p className="text-xs text-muted">
            The visualizer stops after {n} steps. If your code has a loop that never ends, that's why!
          </p>
        )}
      </div>
    </section>
  );
}

/**
 * Scroll so the player's top is near the top of its scroll area: the lesson's side panel when it
 * scrolls by itself, otherwise the page (only if the player starts low on the screen).
 * Top-aligning leaves room for the player to grow as variables appear.
 */
function revealPlayer(el: HTMLElement) {
  const behavior: ScrollBehavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  // 1. The page: if the player ends below the screen, scroll just enough (keeping its top below the nav).
  //    This also lets the lesson's sticky side panel "stick", so all of it is on screen.
  const r = el.getBoundingClientRect();
  if (r.bottom > innerHeight) {
    const delta = Math.min(r.bottom - innerHeight + 16, r.top - 80);
    if (delta > 0) window.scrollBy({ top: delta, behavior });
  }
  // 2. A panel that scrolls by itself (the lesson's side panel): put the player at its top.
  const p = scrollParent(el);
  if (p) {
    const top = el.getBoundingClientRect().top - p.getBoundingClientRect().top + p.scrollTop - 8;
    p.scrollTo({ top, behavior });
  }
}

/** The nearest ancestor that scrolls by itself (not the page), if any. */
function scrollParent(el: HTMLElement): HTMLElement | null {
  let p = el.parentElement;
  while (p && p !== document.body && p !== document.documentElement) {
    const oy = getComputedStyle(p).overflowY;
    if (oy === "auto" || oy === "scroll") return p;
    p = p.parentElement;
  }
  return null;
}

function describe(
  step: TraceStep,
  codeLines: string[],
  finished: boolean,
  error: FriendlyError | null,
): { text: string; code?: string; extra?: string; icon: IconName; tone: "step" | "done" | "error" } {
  const top = step.stack[step.stack.length - 1];
  const lineText = codeLines[step.line - 1]?.trim();
  if (finished) {
    if (error) {
      return {
        text: `Line ${error.line ?? step.line} raised ${error.type}`,
        code: error.line ? codeLines[error.line - 1]?.trim() : undefined,
        extra: error.explanation,
        icon: "bug",
        tone: "error",
      };
    }
    return { text: "The program finished.", extra: "These are the final values of your variables.", icon: "check", tone: "done" };
  }
  if (step.event === "call") {
    const args = Object.entries(top.vars)
      .map(([k, v]) => `${k}=${v.r ?? typeLabel(v)}`)
      .join(", ");
    return { text: `Calling ${top.name}(${args.length > 60 ? "…" : args})`, code: lineText, icon: "layers", tone: "step" };
  }
  if (step.event === "return") {
    return {
      text: `${top.name}() is done and returns ${step.ret?.r ?? (step.ret ? typeLabel(step.ret) : "None")}`,
      icon: "arrowLeft",
      tone: "step",
    };
  }
  return { text: `Next to run: line ${step.line}`, code: lineText, icon: "arrowRight", tone: "step" };
}

function CtrlButton({
  icon,
  label,
  onClick,
  disabled,
  primary,
  roomy,
}: {
  icon: IconName;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  primary?: boolean;
  /** Only shown when the player is wide enough (First / Last; Home and End still work). */
  roomy?: boolean;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      whileTap={disabled ? undefined : { scale: 0.9 }}
      transition={spring}
      className={cn(
        roomy ? "hidden @sm:grid" : "grid",
        "size-9 place-items-center rounded-xl border transition-colors disabled:opacity-35",
        primary ? "border-primary-2/40 bg-primary/15 text-ink hover:bg-primary/25" : "border-line bg-surface text-ink-2 hover:bg-surface-2 hover:text-ink",
      )}
    >
      <Icon name={icon} size={15} />
    </motion.button>
  );
}

function FrameCard({
  frame,
  marks,
  shared,
  active,
  stepIndex,
  ret,
}: {
  frame: TraceFrame;
  marks: Record<string, "new" | "changed">;
  shared: Record<string, Shared>;
  active: boolean;
  stepIndex: number;
  ret?: TraceValue;
}) {
  const entries = Object.entries(frame.vars);
  const data = entries.filter(([, v]) => !isCallable(v));
  const defs = entries.filter(([, v]) => isCallable(v));
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
      transition={softSpring}
      style={{ "--kc": frame.name === "<module>" ? "var(--k-vars)" : "var(--k-stack)" } as CSSProperties}
      className={cn(
        "relative rounded-xl border p-2.5 transition-[border-color,background,box-shadow] duration-300",
        active
          ? "border-[color-mix(in_oklab,var(--viz)_50%,transparent)] bg-[linear-gradient(160deg,color-mix(in_oklab,var(--viz)_10%,transparent),transparent_70%)] shadow-[0_10px_28px_-18px_var(--viz)]"
          : "border-line bg-surface opacity-80",
      )}
    >
      <p className="mb-1.5 flex items-center gap-2 px-1 text-xs font-semibold text-ink-2">
        <span className="grid size-5 shrink-0 place-items-center rounded-md bg-[color-mix(in_oklab,var(--kc)_16%,transparent)] text-[var(--kc)]">
          <Illo kind={frame.name === "<module>" ? "vars" : "stack"} />
        </span>
        <span className="font-mono">{frameTitle(frame)}</span>
        {active && frame.name !== "<module>" && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[color-mix(in_oklab,var(--viz)_18%,transparent)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--viz)]">
            <span className="size-1.5 rounded-full bg-[var(--viz)] motion-safe:animate-pulse" /> running
          </span>
        )}
      </p>
      {data.length === 0 && defs.length === 0 && !ret ? (
        <p className="px-1 pb-0.5 text-xs text-muted">No variables yet.</p>
      ) : (
        <ul className="space-y-0.5">
          <AnimatePresence initial={false}>
            {data.map(([name, v]) => (
              <VarRow key={name} name={name} v={v} mark={marks[name]} shared={shared[name]} stepIndex={stepIndex} />
            ))}
            {ret && <VarRow key="__return__" name="returns" v={ret} mark="new" stepIndex={stepIndex} special />}
          </AnimatePresence>
        </ul>
      )}
      {defs.length > 0 && (
        <div className="mt-1.5 flex flex-wrap gap-1.5 border-t border-line px-1 pt-2">
          {defs.map(([name, v]) => (
            <ValueView key={name} v={v} />
          ))}
        </div>
      )}
    </motion.div>
  );
}

function VarRow({
  name,
  v,
  mark,
  shared,
  stepIndex,
  special,
}: {
  name: string;
  v: TraceValue;
  mark?: "new" | "changed";
  shared?: Shared;
  stepIndex: number;
  special?: boolean;
}) {
  return (
    <motion.li
      layout="position"
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 10, transition: { duration: 0.12 } }}
      transition={softSpring}
      className="relative flex items-start gap-3 overflow-hidden rounded-lg px-1.5 py-1"
    >
      {mark && (
        <motion.span
          key={stepIndex}
          aria-hidden="true"
          className={cn("absolute inset-0 rounded-lg", special ? "bg-success/25" : "bg-[color-mix(in_oklab,var(--viz)_26%,transparent)]")}
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
        />
      )}
      <span className="relative flex w-24 shrink-0 items-center pt-0.5 sm:w-28">
        <span
          className={cn(
            "inline-flex max-w-full items-center gap-1 truncate rounded-md rounded-l-[10px] py-0.5 pr-2 pl-1.5 font-mono text-[12.5px] font-semibold ring-1",
            special
              ? "bg-success/15 text-success ring-success/40"
              : "bg-[color-mix(in_oklab,var(--k-vars)_16%,var(--elev))] text-ink ring-[color-mix(in_oklab,var(--k-vars)_40%,transparent)]",
          )}
        >
          <span aria-hidden="true" className={cn("size-1.5 shrink-0 rounded-full", special ? "bg-success" : "bg-[var(--k-vars)]")} />
          <span className="truncate">{name}</span>
        </span>
      </span>
      <motion.span
        key={valueKey(v)}
        className="relative min-w-0 flex-1 pt-0.5"
        initial={mark === "changed" ? { scale: 1.12, opacity: 0.4 } : false}
        animate={{ scale: 1, opacity: 1 }}
        transition={spring}
        style={{ transformOrigin: "0% 50%" }}
      >
        <span className="relative inline-block max-w-full rounded-md">
          <ValueView v={v} />
          {mark && <Ping sig={`${stepIndex}`} tone={special ? "ok" : "hi"} />}
        </span>
        {shared && (
          <span className={cn("mt-1 flex w-fit items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium", SHARED_TONES[shared.tone])}>
            <Icon name="route" size={11} />
            same {kindOf(v)} as <span className="font-mono font-semibold">{shared.others.join(", ")}</span>
          </span>
        )}
      </motion.span>
      <span className="relative mt-1 shrink-0 rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-muted">{typeLabel(v)}</span>
      {mark && (
        <span className="sr-only">{mark === "new" ? "(new)" : "(changed)"}</span>
      )}
    </motion.li>
  );
}

const SHARED_TONES = [
  "border-accent/40 bg-accent/10 text-accent-ink",
  "border-primary-2/40 bg-primary/10 text-primary-2",
  "border-success/40 bg-success/10 text-success",
  "border-danger/40 bg-danger/10 text-danger",
];

/** Predict mode: "Line 4 is about to run. What will total be?" with 2–4 choices. */
function PredictCard({ q, code, picked, onPick }: { q: Question; code: string; picked?: string; onPick: (o: string) => void }) {
  const done = picked !== undefined;
  const ok = picked === q.answer;
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18 }}
      className="rounded-xl border border-accent/40 bg-accent/[0.06] p-3"
      role="group"
      aria-label="Predict the next value"
    >
      <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-accent-ink uppercase">
        <Icon name="bulb" size={12} /> Predict
      </p>
      <p className="mt-1 text-sm text-ink">
        Line {q.line} is about to run
        {code && (
          <>
            : <span className="font-mono text-[12.5px] text-ink-2">{code}</span>
          </>
        )}
        . What will <span className="font-mono font-semibold">{q.name}</span> be?
        {q.before !== null && <span className="text-muted"> (now {q.before})</span>}
      </p>
      <div className="mt-2.5 flex flex-wrap gap-2">
        {q.options.map((o, i) => {
          const isAnswer = o === q.answer;
          return (
            <button
              key={o}
              type="button"
              disabled={done}
              onClick={() => onPick(o)}
              className={cn(
                "inline-flex min-h-9 items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-[13px] transition-colors",
                !done && "border-line-2 bg-surface text-ink hover:border-accent/60 hover:bg-surface-2",
                done && isAnswer && "border-success/50 bg-success/15 text-ink",
                done && !isAnswer && o === picked && "border-danger/50 bg-danger/12 text-ink line-through",
                done && !isAnswer && o !== picked && "border-line bg-surface text-muted opacity-60",
              )}
            >
              {!done && <span className="font-sans text-[10px] text-muted">{i + 1}</span>}
              {o}
            </button>
          );
        })}
      </div>
      {done && (
        <p role="status" className={cn("mt-2.5 text-sm font-medium", ok ? "text-success" : "text-ink-2")}>
          {ok ? "Right! Press Next to see it happen." : `Not quite: it will be ${q.answer}. Press Next to watch why.`}
        </p>
      )}
    </motion.div>
  );
}

/**
 * The step slider: a coloured track that fills as you go, with dots where something was printed
 * (and a red one for an error). A real range input sits on top, so keyboard and screen readers work.
 */
function Scrubber({ trace, index, error, onChange, valueText }: { trace: TraceData; index: number; error: boolean; onChange: (i: number) => void; valueText: string }) {
  const n = trace.steps.length;
  const pct = (i: number) => (n > 1 ? (i / (n - 1)) * 100 : 0);
  const prints = useMemo(() => {
    const out: number[] = [];
    trace.steps.forEach((s, i) => {
      if (i > 0 && s.out > trace.steps[i - 1].out) out.push(i);
    });
    // Too many dots turn into noise; keep an even sample.
    const max = 80;
    return out.length > max ? out.filter((_, k) => k % Math.ceil(out.length / max) === 0) : out;
  }, [trace]);
  return (
    <div className="relative h-6 rounded-full has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[var(--viz)]">
      <div className="absolute inset-x-1.5 top-1/2 h-2 -translate-y-1/2 rounded-full bg-line-2">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-[linear-gradient(90deg,var(--viz),color-mix(in_oklab,var(--viz)_55%,var(--k-vars)))]"
          initial={false}
          animate={{ width: `${pct(index)}%` }}
          transition={{ type: "spring", stiffness: 300, damping: 34 }}
        />
        {prints.map((i) => (
          <span
            key={i}
            aria-hidden="true"
            title={`Prints at step ${i + 1}`}
            className={cn("absolute top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full", i <= index ? "bg-white/90" : "bg-[var(--k-output)]")}
            style={{ left: `${pct(i)}%` }}
          />
        ))}
        {error && <span aria-hidden="true" className="absolute top-1/2 right-0 size-2.5 translate-x-1/2 -translate-y-1/2 rounded-full bg-danger ring-2 ring-code" />}
        <motion.span
          aria-hidden="true"
          className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[var(--viz)] shadow-[0_0_0_4px_color-mix(in_oklab,var(--viz)_25%,transparent),0_2px_6px_rgb(0_0_0/0.35)]"
          initial={false}
          animate={{ left: `${pct(index)}%` }}
          transition={{ type: "spring", stiffness: 300, damping: 34 }}
        />
      </div>
      <input
        type="range"
        min={0}
        max={n - 1}
        value={index}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label="Step"
        aria-valuetext={valueText}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
      />
    </div>
  );
}
