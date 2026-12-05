import { useCallback, useRef, useState } from "react";
import { useCodeRunner } from "@/hooks/usePython";
import type { JudgeEvent, JudgeRow, RunResult } from "@/python/protocol";
import { toPythonSpec, type JudgeSpec } from "@/data/dsa/content-types";

export type JudgeKind = "run" | "submit";

export interface JudgeState {
  kind: JudgeKind;
  total: number;
  limitMs: number;
  guess?: string | null;
  needed?: string | null;
  rows: JudgeRow[];
  /** Test number running now. */
  current: number | null;
  done: boolean;
  result?: RunResult;
  /** A test that never finished (stopped by the watchdog). */
  runaway?: number;
  /** The learner's file itself is running (before the tests start). */
  loading?: boolean;
  /** Why the run ended without a report, in plain English. */
  failure?: { title: string; detail: string };
}

/** Run a DSA problem's tests: "run" = visible examples only, "submit" = every test. Rows stream in live. */
export function useJudge() {
  const { run, running, stop, lines } = useCodeRunner();
  const [state, setState] = useState<JudgeState | null>(null);
  const live = useRef<JudgeState | null>(null);

  const update = (next: JudgeState) => {
    live.current = next;
    setState(next);
  };

  const judge = useCallback(
    async (code: string, spec: JudgeSpec, kind: JudgeKind): Promise<{ state: JudgeState; result: RunResult }> => {
      const py = toPythonSpec(spec, kind === "run");
      update({
        kind,
        total: py.tests.length,
        limitMs: spec.timeLimitMs ?? 2000,
        rows: [],
        current: null,
        done: false,
      });
      const onEvent = (ev: JudgeEvent) => {
        const s = live.current;
        if (!s) return;
        if (ev.t === "load") update({ ...s, loading: true });
        else if (ev.t === "begin")
          update({
            ...s,
            loading: false,
            total: ev.total,
            limitMs: ev.limitMs,
            guess: ev.guess,
            needed: ev.needed,
          });
        else if (ev.t === "start") update({ ...s, current: ev.i });
        else update({ ...s, current: null, rows: [...s.rows, ev.row] });
      };
      const result = await run({ code, tests: JSON.stringify(py), mode: "judge", timeoutMs: 120_000 }, onEvent);

      const s = live.current!;
      let final: JudgeState;
      if (result.status === "ok" && result.judge) {
        const j = result.judge;
        final = {
          ...s,
          rows: j.rows,
          total: j.total,
          limitMs: j.limitMs,
          guess: j.guess,
          needed: j.needed,
          current: null,
          done: true,
          result,
        };
      } else if (result.status === "timeout" && s.current != null) {
        // The watchdog stopped a test that would never finish: mark it, and the rest as not run.
        const rows = [...s.rows];
        const t = py.tests[s.current - 1];
        rows.push({
          i: s.current,
          visible: !!t?.visible,
          large: !!t?.large,
          note: t?.note ?? "",
          status: "tle",
          correct: false,
          message: `Didn't finish within ${(s.limitMs / 1000).toFixed(1)} s.`,
        });
        for (let i = s.current + 1; i <= py.tests.length; i++) {
          const u = py.tests[i - 1];
          rows.push({
            i,
            visible: !!u.visible,
            large: !!u.large,
            note: u.note,
            status: "skipped",
            message: "Not run: an earlier test never finished.",
          });
        }
        final = {
          ...s,
          rows,
          current: null,
          done: true,
          result,
          runaway: s.current,
        };
      } else {
        final = {
          ...s,
          current: null,
          done: true,
          result,
          failure: failureOf(result, s),
        };
      }
      update(final);
      return { state: final, result };
    },
    [run],
  );

  const reset = useCallback(() => {
    live.current = null;
    setState(null);
  }, []);

  return { state, judge, reset, running, stop, lines };
}

function failureOf(result: RunResult, s: JudgeState): JudgeState["failure"] {
  switch (result.status) {
    case "error":
      return undefined; // shown with the friendly error explanation
    case "stopped":
      return { title: "Stopped", detail: "You stopped the tests." };
    case "timeout":
      return s.loading
        ? {
            title: "Your code never finished loading",
            detail: "Something outside your function keeps running. Is there an endless loop, or a call at the bottom of your file?",
          }
        : {
            title: "The tests took too long",
            detail: "They were stopped. Try again, or make your solution faster.",
          };
    case "crashed":
      return {
        title: "Python stopped unexpectedly",
        detail:
          "This can happen with very deep recursion or a huge structure built outside your function. Python has been restarted: try again." +
          (result.error?.message ? ` (${result.error.message})` : ""),
      };
    default:
      return result.judge
        ? undefined
        : {
            title: "Something went wrong",
            detail: "The tests didn't report back. Try again.",
          };
  }
}

/** Plain-English sentence for a too-slow result. */
export function tleMessage(s: Pick<JudgeState, "guess" | "needed" | "limitMs">, row: JudgeRow): string {
  const secs = (s.limitMs / 1000).toFixed(1);
  const who = row.visible ? `Test ${row.i}` : `Hidden test ${row.i}`;
  const runaway = row.message?.startsWith("Didn't finish");
  if (runaway && !row.large) {
    // A small input should finish instantly: this is almost always a loop that never ends.
    return `${who} (${row.note}) didn't finish within ${secs} s. That's a small input, so look for a loop that never ends: does something change each time round, so the condition eventually becomes false?`;
  }
  const first =
    row.correct === true
      ? "Your answer is correct, but too slow for big inputs."
      : runaway
        ? `${who} (${row.note}) didn't finish within ${secs} s.`
        : "Too slow for big inputs, and the answer wasn't right either.";
  if (s.guess && s.needed) return `${first} Your code looks like ${s.guess}; this problem needs ${s.needed} or better.`;
  if (s.guess) return `${first} Your code looks like ${s.guess}.`;
  if (s.needed) return `${first} This problem needs ${s.needed} or better.`;
  return first;
}
