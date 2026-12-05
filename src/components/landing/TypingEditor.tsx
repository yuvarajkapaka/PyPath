import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { LANDING_SCRIPTS } from "@/content/landingScripts";
import { highlightPython, type Token } from "@/lib/highlight";
import { Icon } from "@/components/ui/Icon";
import { softSpring, spring } from "@/lib/motion";
import { cn } from "@/lib/cn";

type Phase = "typing" | "running" | "output" | "erasing";

const LINE_H = 22; // px, matches leading-[22px]
const MAX_LINES = Math.max(...LANDING_SCRIPTS.map((s) => s.code.replace(/\n$/, "").split("\n").length));

/** Clip highlighted tokens to the first `n` characters. */
function clip(tokens: Token[], n: number): Token[] {
  const out: Token[] = [];
  let left = n;
  for (const t of tokens) {
    if (left <= 0) break;
    out.push(t.text.length <= left ? t : { ...t, text: t.text.slice(0, left) });
    left -= t.text.length;
  }
  return out;
}

/**
 * A fake editor that types Python by itself, "runs" it and shows the output, then moves to the next file.
 * Pauses when off-screen. With reduced motion it shows the finished program and output right away.
 */
export function TypingEditor({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [index, setIndex] = useState(0);
  const script = LANDING_SCRIPTS[index];
  const code = script.code.replace(/\n$/, "");
  const [typed, setTyped] = useState(reduce ? code.length : 0);
  const [phase, setPhase] = useState<Phase>(reduce ? "output" : "typing");
  const [shownLines, setShownLines] = useState(reduce ? 99 : 0);
  const tokens = useMemo(() => highlightPython(code), [code]);
  const outLines = script.output.split("\n");

  // The typing / run / output / next loop.
  useEffect(() => {
    if (reduce || !inView) return;
    let t: ReturnType<typeof setTimeout>;
    if (phase === "typing") {
      if (typed >= code.length) {
        t = setTimeout(() => setPhase("running"), 450);
      } else {
        const ch = code[typed];
        // Indentation after a newline appears at once, like an editor's auto-indent.
        let step = 1;
        if (ch === "\n") while (code[typed + step] === " ") step++;
        const delay = ch === "\n" ? 150 : ch === " " ? 30 : 26 + Math.random() * 38;
        t = setTimeout(() => setTyped((n) => Math.min(code.length, n + step)), delay);
      }
    } else if (phase === "running") {
      t = setTimeout(() => {
        setPhase("output");
        setShownLines(0);
      }, 650);
    } else if (phase === "output") {
      if (shownLines < outLines.length) t = setTimeout(() => setShownLines((n) => n + 1), shownLines === 0 ? 80 : 220);
      else t = setTimeout(() => setPhase("erasing"), 2800);
    } else if (phase === "erasing") {
      t = setTimeout(() => {
        setIndex((i) => (i + 1) % LANDING_SCRIPTS.length);
        setTyped(0);
        setShownLines(0);
        setPhase("typing");
      }, 380);
    }
    return () => clearTimeout(t);
  }, [reduce, inView, phase, typed, code, shownLines, outLines.length]);

  function jumpTo(i: number) {
    const c = LANDING_SCRIPTS[i].code.replace(/\n$/, "");
    setIndex(i);
    if (reduce) {
      setTyped(c.length);
      setPhase("output");
      setShownLines(99);
    } else {
      setTyped(0);
      setShownLines(0);
      setPhase("typing");
    }
  }

  const visible = clip(tokens, typed);
  const lineCount = Math.max(1, code.slice(0, typed).split("\n").length);
  const caretOn = phase === "typing";

  return (
    <div ref={ref} className={cn("glass-strong overflow-hidden rounded-[1.4rem] shadow-2xl", className)}>
      {/* window bar + file tabs */}
      <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-3 rounded-full bg-[#ff5f57]/80" />
          <span className="size-3 rounded-full bg-[#febc2e]/80" />
          <span className="size-3 rounded-full bg-[#28c840]/80" />
        </span>
        <div role="tablist" aria-label="Example programs" className="flex min-w-0 gap-1 overflow-x-auto">
          {LANDING_SCRIPTS.map((s, i) => (
            <button
              key={s.file}
              role="tab"
              type="button"
              aria-selected={i === index}
              onClick={() => jumpTo(i)}
              className={cn(
                "relative shrink-0 rounded-md px-2.5 py-1 font-mono text-xs transition-colors",
                i === index ? "text-ink" : "text-muted hover:text-ink-2",
              )}
            >
              {i === index && (
                <motion.span layoutId="te-tab" transition={spring} className="absolute inset-0 rounded-md bg-surface-2 ring-1 ring-line" />
              )}
              <span className="relative">{s.file}</span>
            </button>
          ))}
        </div>
      </div>

      {/* code */}
      <motion.div
        animate={{ opacity: phase === "erasing" ? 0 : 1 }}
        transition={{ duration: 0.3 }}
        className="flex bg-code/70 px-2 py-4 font-mono text-[12px] leading-[22px] sm:text-sm"
        style={{ minHeight: MAX_LINES * LINE_H + 32 }}
        aria-label={`${script.file}: ${code}`}
        role="img"
      >
        <div className="w-8 shrink-0 pr-3 text-right text-muted/60 select-none" aria-hidden="true">
          {Array.from({ length: lineCount }, (_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <pre className="min-w-0 flex-1 overflow-x-auto whitespace-pre [scrollbar-width:none]" aria-hidden="true">
          {visible.map((t, i) => (
            <span key={i} className={t.cls}>
              {t.text}
            </span>
          ))}
          <span
            className={cn(
              "ml-px inline-block h-[17px] w-[2px] translate-y-[3px] bg-accent",
              caretOn ? "animate-[pp-blink_1s_steps(1)_infinite]" : "opacity-0",
            )}
          />
        </pre>
      </motion.div>

      {/* run bar + output */}
      <div className="border-t border-line">
        <div className="flex items-center gap-3 px-4 py-2.5">
          <motion.span
            layout
            transition={spring}
            animate={phase === "running" && !reduce ? { scale: [1, 0.92, 1] } : { scale: 1 }}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold text-white",
              phase === "output" ? "bg-success/90 text-[#06281a]" : "bg-gradient-to-b from-primary-2 to-primary",
            )}
            aria-hidden="true"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={phase === "running" ? "run" : phase === "output" ? "done" : "idle"}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15 }}
                className="inline-flex items-center gap-1.5"
              >
                {phase === "running" ? (
                  <>
                    <span className="size-3 animate-spin rounded-full border-2 border-white/40 border-t-white" /> Running
                  </>
                ) : phase === "output" ? (
                  <>
                    <Icon name="check" size={13} strokeWidth={3} /> Done
                  </>
                ) : (
                  <>
                    <Icon name="play" size={12} /> Run
                  </>
                )}
              </motion.span>
            </AnimatePresence>
          </motion.span>
          <span className="text-xs text-muted">
            <span className="kbd">Ctrl</span> + <span className="kbd">Enter</span>
          </span>
          <span className="ml-auto inline-flex items-center gap-1.5 text-xs text-muted">
            <span className="size-1.5 rounded-full bg-success" /> Python 3 in your browser
          </span>
        </div>
        <div className="min-h-[5.5rem] border-t border-line bg-code/50 px-4 py-3 font-mono text-[13px] leading-[22px]" aria-live="off">
          <p className="mb-1 text-[11px] font-sans font-semibold tracking-wider text-muted uppercase">Output</p>
          <AnimatePresence initial={false}>
            {(phase === "output" || phase === "erasing") &&
              outLines.slice(0, shownLines).map((l, i) => (
                <motion.p
                  key={`${index}-${i}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: phase === "erasing" ? 0 : 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={softSpring}
                  className="text-ink"
                >
                  {l}
                </motion.p>
              ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
