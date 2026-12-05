import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { python, type RunnerStatus } from "@/python/runner";
import type { JudgeEvent, OutputEvent, RunRequest, RunResult } from "@/python/protocol";

export function usePythonStatus(): RunnerStatus {
  return useSyncExternalStore(python.subscribe, python.getStatus, python.getStatus);
}

export interface OutputLine {
  id: number;
  kind: "out" | "err" | "input" | "info";
  text: string;
  /** For input lines: the value read from the Input box. */
  value?: string;
  /** Line not finished yet (no newline printed). */
  open?: boolean;
}

let lineId = 0;

export function applyEvents(lines: OutputLine[], events: OutputEvent[]): OutputLine[] {
  const out = lines.slice();
  for (const ev of events) {
    const last = out[out.length - 1];
    if (ev.kind === "info") {
      out.push({ id: ++lineId, kind: "info", text: ev.text });
    } else if (ev.kind === "input") {
      if (last?.open && last.kind === "out") {
        out[out.length - 1] = { ...last, kind: "input", text: last.text + ev.prompt, value: ev.value, open: false };
      } else {
        out.push({ id: ++lineId, kind: "input", text: ev.prompt, value: ev.value });
      }
    } else if (last?.open && last.kind === ev.kind) {
      out[out.length - 1] = { ...last, text: last.text + ev.text, open: ev.open };
    } else {
      out.push({ id: ++lineId, kind: ev.kind, text: ev.text, open: ev.open });
    }
  }
  return out;
}

/**
 * Per-editor run state: streamed output lines, the last result, and run/stop.
 * Output updates are batched once per animation frame.
 */
export function useCodeRunner() {
  const [lines, setLines] = useState<OutputLine[]>([]);
  const [result, setResult] = useState<RunResult | null>(null);
  const [running, setRunning] = useState(false);
  const [lastMode, setLastMode] = useState<RunRequest["mode"]>("run");
  const queue = useRef<OutputEvent[]>([]);
  const raf = useRef(0);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      cancelAnimationFrame(raf.current);
    };
  }, []);

  const flush = useCallback(() => {
    raf.current = 0;
    const q = queue.current;
    queue.current = [];
    if (q.length && mounted.current) setLines((l) => applyEvents(l, q));
  }, []);

  const run = useCallback(
    async (req: RunRequest, onJudge?: (event: JudgeEvent) => void): Promise<RunResult> => {
      cancelAnimationFrame(raf.current);
      raf.current = 0;
      queue.current = [];
      setLines([]);
      setResult(null);
      setRunning(true);
      setLastMode(req.mode ?? "run");
      const res = await python.run(
        req,
        (events) => {
          queue.current.push(...events);
          if (!raf.current) raf.current = requestAnimationFrame(flush);
        },
        onJudge,
      );
      cancelAnimationFrame(raf.current);
      flush();
      if (mounted.current) {
        setResult(res);
        setRunning(false);
      }
      return res;
    },
    [flush],
  );

  const stop = useCallback(() => python.stop(), []);

  const clear = useCallback(() => {
    setLines([]);
    setResult(null);
  }, []);

  return { lines, result, running, lastMode, run, stop, clear };
}
