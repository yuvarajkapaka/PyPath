import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { TraceData, TraceFrame, TraceStep, TraceValue } from "@/python/protocol";
import type { FriendlyError } from "@/python/friendlyErrors";
import { ValueView, typeLabel, valueKey } from "./ValueView";
import { changeSummary, kindOf, questionAt, sharedObjects, type Question, type Shared } from "./insights";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Segmented } from "@/components/ui/Segmented";
import { softSpring, spring } from "@/lib/motion";
import { cn } from "@/lib/cn";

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
}) {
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
    if (i > index && pending) return;
    onIndex(Math.max(0, Math.min(n - 1, i)));
  };
  function answer(opt: string) {
    if (!pending) return;
    setPicked((p) => ({ ...p, [index]: opt }));
  }
  function togglePlay() {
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
      className="glass flex min-w-0 flex-col overflow-hidden rounded-[var(--radius-card)] outline-none"
    >
      {/* header */}
      <header className="flex items-center gap-2 border-b border-line px-3 py-2">
        <span className="grid size-7 place-items-center rounded-lg bg-accent/15 text-accent-ink">
          <Icon name="eye" size={15} />
        </span>
        <h3 className="text-sm font-semibold text-ink">Visualize</h3>
        <span className="font-mono text-xs whitespace-nowrap text-muted tabular-nums">
          step {index + 1} / {n}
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
          <CtrlButton icon="prev" label="First step" onClick={() => go(0)} disabled={index === 0} />
          <CtrlButton icon="arrowLeft" label="Previous step" onClick={() => go(index - 1)} disabled={index === 0} />
          <motion.button
            type="button"
            onClick={togglePlay}
            whileTap={{ scale: 0.92 }}
            transition={spring}
            aria-label={playing ? "Pause" : last ? "Play again from the start" : "Play"}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-gradient-to-b from-primary-2 to-primary px-3.5 text-sm font-semibold text-white shadow-[0_8px_20px_-10px_var(--primary)]"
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
          <CtrlButton icon="skip" label="Last step" onClick={() => go(n - 1)} disabled={last || pending} />
          <button
            type="button"
            aria-pressed={predict}
            onClick={() => {
              setPredict((p) => !p);
              setPlaying(false);
            }}
            title="Guess each new value before the line runs"
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-semibold transition-colors",
              predict ? "border-accent/50 bg-accent/15 text-accent-ink" : "border-line bg-surface text-ink-2 hover:bg-surface-2 hover:text-ink",
            )}
          >
            <Icon name="bulb" size={14} /> Predict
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
        <div className="flex items-center gap-3">
          <input
            type="range"
            min={0}
            max={n - 1}
            value={index}
            onChange={(e) => {
              setPlaying(false);
              go(Number(e.target.value));
            }}
            aria-label="Step"
            aria-valuetext={`Step ${index + 1} of ${n}: ${desc.text}`}
            className="h-1.5 w-full cursor-pointer accent-primary-2"
          />
        </div>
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
                  : "border-accent/30 bg-accent/[0.06]",
            )}
          >
            <span
              className={cn(
                "mt-0.5 grid size-6 shrink-0 place-items-center rounded-md",
                desc.tone === "error" ? "bg-danger/15 text-danger" : desc.tone === "done" ? "bg-success/15 text-success" : "bg-accent/15 text-accent-ink",
              )}
            >
              <Icon name={desc.icon} size={14} strokeWidth={desc.icon === "check" ? 3 : 2} />
            </span>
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
        <div className="rounded-xl border border-line bg-code/60">
          <p className="flex items-center gap-1.5 border-b border-line px-3 py-1.5 text-[11px] font-semibold tracking-wider text-muted uppercase">
            <Icon name="terminal" size={12} /> Printed so far
          </p>
          <pre className="max-h-40 overflow-auto px-3 py-2 font-mono text-[12.5px] leading-[1.6] whitespace-pre-wrap text-ink">
            {printed ? (
              <>
                {printed.slice(0, printed.length - newlyPrinted.length)}
                {newlyPrinted && (
                  <motion.span key={index} className="text-accent-ink" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
                    {newlyPrinted}
                  </motion.span>
                )}
              </>
            ) : (
              <span className="text-muted">Nothing printed yet.</span>
            )}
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
}: {
  icon: IconName;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  primary?: boolean;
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
        "grid size-9 place-items-center rounded-xl border transition-colors disabled:opacity-35",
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
      className={cn(
        "rounded-xl border p-2.5 transition-colors duration-300",
        active ? "border-primary-2/40 bg-primary/[0.06]" : "border-line bg-surface",
      )}
    >
      <p className="mb-1.5 flex items-center gap-2 px-1 text-xs font-semibold text-ink-2">
        <span className="font-mono">{frameTitle(frame)}</span>
        {active && frame.name !== "<module>" && (
          <span className="rounded-full bg-primary/20 px-1.5 py-0.5 text-[10px] font-semibold text-primary-2">running</span>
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
          className={cn("absolute inset-0 rounded-lg", special ? "bg-success/25" : "bg-accent/25")}
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
        />
      )}
      <span className={cn("relative w-20 shrink-0 truncate pt-1 font-mono text-[13px] font-semibold sm:w-24", special ? "text-success" : "text-ink")}>
        {name}
      </span>
      <motion.span
        key={valueKey(v)}
        className="relative min-w-0 flex-1 pt-0.5"
        initial={mark === "changed" ? { scale: 1.12, opacity: 0.4 } : false}
        animate={{ scale: 1, opacity: 1 }}
        transition={spring}
        style={{ transformOrigin: "0% 50%" }}
      >
        <ValueView v={v} />
        {shared && (
          <span className={cn("mt-1 flex w-fit items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium", SHARED_TONES[shared.tone])}>
            <Icon name="route" size={11} />
            same {kindOf(v)} as <span className="font-mono font-semibold">{shared.others.join(", ")}</span>
          </span>
        )}
      </motion.span>
      <span className="relative shrink-0 pt-1.5 text-[10px] text-muted">{typeLabel(v)}</span>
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
