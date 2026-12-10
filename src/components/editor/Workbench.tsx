import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { AnimatePresence } from "motion/react";
import { TracePlayer } from "@/components/visualize/TracePlayer";
import { toFriendly, type FriendlyError } from "@/python/friendlyErrors";
import { useProgress } from "@/store/progressStore";
import { motion, useAnimate, useReducedMotion } from "motion/react";
import { CodeEditor } from "./CodeEditor";
import { OutputPanel } from "./OutputPanel";
import { RunButton } from "./RunButton";
import { InputBox } from "./InputBox";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { useCodeRunner, usePythonStatus } from "@/hooks/usePython";
import { python } from "@/python/runner";
import type { RunMode, RunResult, TraceData } from "@/python/protocol";
import { modKey } from "@/lib/platform";
import { cn } from "@/lib/cn";
import { nudge } from "@/lib/motion";

export interface WorkbenchProps {
  /** Starting code (also what Reset goes back to). */
  initialCode: string;
  /** Controlled code (optional). */
  code?: string;
  onCodeChange?: (code: string) => void;
  /** Hidden tests. When given, a "Check" button appears. */
  tests?: string;
  initialStdin?: string;
  /** Called as the Input box changes, e.g. so the Playground can keep and share it. */
  onStdinChange?: (stdin: string) => void;
  /** "auto" shows the Input box when the code calls input(). */
  showInput?: "auto" | boolean;
  onResult?: (result: RunResult, mode: RunMode) => void;
  /** "side": editor and output side by side on wide screens. */
  layout?: "stack" | "side";
  minLines?: number;
  maxLines?: number;
  fileName?: string;
  checkLabel?: string;
  toolbarExtra?: ReactNode;
  outputMaxHeight?: number;
  emptyOutputText?: string;
  className?: string;
  /** Hide the test result card (when the parent shows its own). */
  hideTestCard?: boolean;
  ariaLabel?: string;
  /** XP to show on the pass card. */
  passReward?: number;
  /** When set, Check always uses this input (so tests are predictable). */
  checkStdin?: string;
  /** Identifies this editor for "Bug Squasher" tracking. */
  trackKey?: string;
  /** Show the Visualize button (step through the code line by line). Default true. */
  visualize?: boolean;
}

export function Workbench({
  initialCode,
  code: controlledCode,
  onCodeChange,
  tests,
  initialStdin = "",
  onStdinChange,
  showInput = "auto",
  onResult,
  layout = "stack",
  minLines,
  maxLines,
  fileName = "main.py",
  checkLabel = "Check",
  toolbarExtra,
  outputMaxHeight,
  emptyOutputText,
  className,
  hideTestCard,
  ariaLabel,
  passReward,
  checkStdin,
  trackKey,
  visualize = true,
}: WorkbenchProps) {
  const autoKey = useId();
  const recordRun = useProgress((s) => s.recordRun);
  const [localCode, setLocalCode] = useState(initialCode);
  const code = controlledCode ?? localCode;
  // Run/Check read from refs so a shortcut pressed right after typing never sees stale code.
  const codeRef = useRef(code);
  codeRef.current = code;
  const setCode = useCallback(
    (c: string) => {
      codeRef.current = c;
      setLocalCode(c);
      onCodeChange?.(c);
    },
    [onCodeChange],
  );
  const [stdin, setStdin] = useState(initialStdin);
  const stdinRef = useRef(stdin);
  stdinRef.current = stdin;
  const [inputOpen, setInputOpen] = useState(showInput === true || (showInput === "auto" && /\binput\s*\(/.test(code)));
  const status = usePythonStatus();
  const { lines, result, running, lastMode, run, stop } = useCodeRunner();
  const [scope, animate] = useAnimate();
  const reduce = useReducedMotion();
  const [errorShown, setErrorShown] = useState(true);

  // Start downloading Python as soon as an editor is on screen.
  useEffect(() => python.preload(), []);

  // Open the Input box the first time the code starts using input().
  useEffect(() => {
    if (showInput === "auto" && !inputOpen && /\binput\s*\(/.test(code)) setInputOpen(true);
  }, [code, showInput, inputOpen]);

  const otherRunning = status.phase === "running" && !running;

  // Visualize mode: a recorded run you can step through. Editing the code leaves it.
  const [viz, setViz] = useState<{ trace: TraceData; error: FriendlyError | null; code: string } | null>(null);
  const [step, setStep] = useState(0);
  const exitViz = useCallback(() => setViz(null), []);
  const onVisualize = useCallback(async () => {
    if (running || otherRunning) return;
    setViz(null);
    setErrorShown(true);
    const src = codeRef.current;
    const res = await run({ code: src, stdin: stdinRef.current, mode: "trace" });
    if (res.status === "ok" || res.status === "error") recordRun(trackKey ?? autoKey, res.status === "error");
    if (res.trace && res.trace.steps.length > 0) {
      setStep(0);
      setViz({ trace: res.trace, error: res.error ? toFriendly(res.error) : null, code: src });
    }
  }, [running, otherRunning, run, recordRun, trackKey, autoKey]);

  const execute = useCallback(
    async (mode: RunMode) => {
      if (running || otherRunning) return;
      setViz(null);
      setErrorShown(true);
      const res = await run({
        code: codeRef.current,
        stdin: mode === "check" && checkStdin !== undefined ? checkStdin : stdinRef.current,
        tests: mode === "check" ? tests : undefined,
        mode,
      });
      if (res.status === "ok" || res.status === "error") recordRun(trackKey ?? autoKey, res.status === "error");
      const failed =
        res.status === "error" ||
        res.status === "timeout" ||
        (mode === "check" && res.tests && (res.tests.failures.length > 0 || res.tests.passed < res.tests.total));
      if (failed && mode === "check" && !reduce && scope.current) {
        void animate(scope.current, { x: nudge.x }, { duration: 0.34, ease: "easeOut" });
      }
      onResult?.(res, mode);
    },
    [running, otherRunning, run, tests, reduce, animate, scope, onResult, checkStdin, recordRun, trackKey, autoKey],
  );

  const onRun = useCallback(() => void execute("run"), [execute]);
  const onCheck = useCallback(() => (tests ? void execute("check") : void execute("run")), [execute, tests]);

  const editorError =
    !viz && errorShown && result?.error?.line ? { line: result.error.line, message: result.error.message } : null;
  const vizLine = viz ? viz.trace.steps[Math.min(step, viz.trace.steps.length - 1)]?.line : null;

  return (
    <div className={cn("grid gap-4", layout === "side" && "xl:grid-cols-2", className)}>
      <motion.div ref={scope} className="glass glow-hover min-w-0 overflow-clip rounded-[var(--radius-card)]">
        {/* toolbar */}
        <div className="flex items-center gap-2 border-b border-line px-3 py-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-surface-2 px-2 py-1 font-mono text-xs text-ink-2">
            <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
            {fileName}
          </span>
          <div className="ml-auto flex items-center gap-1">
            {toolbarExtra}
            {showInput !== false && (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setInputOpen((o) => !o)}
                aria-expanded={inputOpen}
                title="Values for input()"
              >
                <Icon name="keyboard" size={15} />
                <span className="hidden sm:inline">Input</span>
              </Button>
            )}
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                setViz(null);
                setCode(initialCode);
              }}
              title="Reset to the starting code"
              aria-label="Reset code"
            >
              <Icon name="reset" size={15} />
              <span className="hidden sm:inline">Reset</span>
            </Button>
          </div>
        </div>

        <CodeEditor
          value={code}
          onChange={(v) => {
            setCode(v);
            if (errorShown) setErrorShown(false);
            if (viz) setViz(null);
          }}
          onRun={onRun}
          onCheck={onCheck}
          error={editorError}
          highlightLine={vizLine}
          minLines={minLines}
          maxLines={maxLines}
          ariaLabel={ariaLabel}
        />

        <InputBox
          open={inputOpen}
          value={stdin}
          onChange={(v) => {
            setStdin(v);
            onStdinChange?.(v);
          }}
        />

        {/* actions: on phones they stick above the tab bar, so Run stays in reach while you scroll a long editor */}
        <div className="flex flex-wrap items-center gap-2 border-t border-line bg-surface px-3 py-2.5 max-md:sticky max-md:bottom-[calc(4.75rem+env(safe-area-inset-bottom))] max-md:z-10">
          <RunButton
            running={running && lastMode === "run"}
            onClick={onRun}
            disabled={otherRunning || running}
            title={`Run (${modKey}+Enter)`}
          />
          {tests && (
            <RunButton
              running={running && lastMode === "check"}
              onClick={onCheck}
              label={checkLabel}
              icon="check"
              variant="accent"
              disabled={running || otherRunning}
              title={`${checkLabel} (${modKey}+Shift+Enter)`}
            />
          )}
          {visualize && (
            <RunButton
              running={running && lastMode === "trace"}
              onClick={() => void onVisualize()}
              label="Visualize"
              icon="eye"
              variant="secondary"
              disabled={running || otherRunning}
              title="Step through your code line by line"
            />
          )}
          {running && (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
              <Button size="md" variant="secondary" onClick={stop}>
                <Icon name="stop" size={12} /> Stop
              </Button>
            </motion.div>
          )}
          <span className="ml-auto hidden text-xs text-muted sm:inline">
            <kbd className="kbd">{modKey}</kbd> + <kbd className="kbd">Enter</kbd> run
            {tests && (
              <>
                {" · "}
                <kbd className="kbd">Shift</kbd> to check
              </>
            )}
          </span>
        </div>
      </motion.div>

      <AnimatePresence mode="wait" initial={false}>
        {viz ? (
          <motion.div
            key="viz"
            className="min-w-0"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8, transition: { duration: 0.14 } }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <TracePlayer
              trace={viz.trace}
              error={viz.error}
              index={step}
              onIndex={setStep}
              onExit={exitViz}
              codeLines={viz.code.split("\n")}
            />
          </motion.div>
        ) : (
          <motion.div
            key="out"
            className="min-w-0"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8, transition: { duration: 0.12 } }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <OutputPanel
              lines={lines}
              result={result}
              running={running}
              status={status}
              maxHeight={outputMaxHeight}
              emptyText={emptyOutputText}
              hideTests={hideTestCard}
              passReward={passReward}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
