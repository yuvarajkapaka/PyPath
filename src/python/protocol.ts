/** Shared types for the main thread <-> Pyodide worker messages. */

/** "-dsa" modes run with the DSA helpers (ListNode, TreeNode, collections, heapq…) already defined. */
export type RunMode = "run" | "check" | "trace" | "judge" | "run-dsa" | "trace-dsa";

export interface RunRequest {
  code: string;
  /** Text for the Input box: one value per line. */
  stdin?: string;
  /** Hidden test code (assert statements) run after the user's code. */
  tests?: string;
  mode?: RunMode;
  timeoutMs?: number;
}

export interface PyError {
  type: string;
  message: string;
  line?: number | null;
  col?: number | null;
  traceback: string;
  name?: string | null;
}

export interface TestReport {
  passed: number;
  total: number;
  /** `hint`: the likely cause, when an `assert a == b` failed (src/python/mistakes.py). */
  failures: { message: string; hint?: string }[];
  /** Pass/fail of each check in order (older reports may not have it). */
  results?: boolean[];
}

export interface TraceValue {
  t: string;
  r?: string;
  items?: TraceValue[];
  pairs?: [TraceValue, TraceValue][];
  obj?: boolean;
  more?: number;
  /** Mutable objects only (lists, dicts, sets, instances): Python's id(), to spot names sharing one object. */
  id?: number;
}

export interface TraceFrame {
  name: string;
  line: number;
  vars: Record<string, TraceValue>;
}

export interface TraceStep {
  line: number;
  event: "line" | "call" | "return";
  stack: TraceFrame[];
  /** Length of printed output at this step. */
  out: number;
  ret?: TraceValue;
  /** DSA trace mode: data structures found in the current frame (src/python/dsa_viz.py). */
  ds?: DsStruct[];
}

/** One drawable data structure from src/python/dsa_viz.py. */
export type DsStruct =
  | { k: "array"; name: string; items: string[]; nums: number[] | null; len: number; ptr: Record<string, number> }
  | { k: "grid"; name: string; rows: string[][]; dp: boolean; cell: [number, number] | null; nrows: number; ncols: number }
  | { k: "map"; name: string; pairs: [string, string][]; len: number }
  | { k: "set"; name: string; items: string[]; len: number }
  | { k: "stack"; name: string; items: string[]; len: number }
  | { k: "queue"; name: string; items: string[]; len: number }
  | { k: "heap"; name: string; items: string[]; len: number }
  | { k: "linked"; nodes: { id: number; v: string }[]; edges: [number, number][]; prev: [number, number][]; ptr: Record<string, number> }
  | { k: "tree"; nodes: { id: number; v: string; l: number; r: number }[]; roots: number[]; ptr: Record<string, number> }
  | { k: "trie"; name: string; nodes: { id: number; ch: string; end: boolean; kids: number[] }[]; root: number }
  | {
      k: "graph";
      name: string;
      nodes: string[];
      edges: [string, string, string | null][];
      directed: boolean;
      visited: string[];
      frontier: string[];
      current: string | null;
    }
  | { k: "note"; text: string };

export interface TraceData {
  steps: TraceStep[];
  truncated: boolean;
  output: string;
}

/** One test row from the DSA judge (src/python/dsa_judge.py). Hidden tests carry no input/expected/got. */
export interface JudgeRow {
  i: number;
  visible: boolean;
  large: boolean;
  note: string;
  status: "pass" | "fail" | "error" | "tle" | "skipped" | "broken";
  ms?: number;
  input?: string;
  expected?: string;
  got?: string;
  message?: string;
  /** The likely cause of a wrong answer (src/python/mistakes.py). Never shows the expected value. */
  hint?: string;
  printed?: string;
  /** For "tle": was the (slow) answer right? */
  correct?: boolean;
  /** Printed-output problems: row-by-row comparison. */
  diff?: { exp: string | null; got: string | null; ok: boolean }[];
  error?: PyError;
}

export interface JudgeReport {
  rows: JudgeRow[];
  passed: number;
  total: number;
  limitMs: number;
  factor: number;
  guess?: string | null;
  needed?: string | null;
  tle?: boolean;
  /** The function or class the problem needs wasn't found. */
  missing?: string;
}

export type JudgeEvent =
  /** The learner's file is about to run (before any test). */
  | { t: "load"; limitMs: number }
  | {
      t: "begin";
      total: number;
      limitMs: number;
      guess?: string | null;
      needed?: string | null;
    }
  | { t: "start"; i: number; limitMs: number }
  | { t: "end"; row: JudgeRow };

export type RunStatus = "ok" | "error" | "timeout" | "stopped" | "crashed";

export interface RunResult {
  status: RunStatus;
  error?: PyError;
  tests?: TestReport;
  trace?: TraceData;
  judge?: JudgeReport;
  ms?: number;
}

/** One streamed output event. */
export type OutputEvent =
  { kind: "out" | "err"; text: string; open: boolean } | { kind: "input"; prompt: string; value: string } | { kind: "info"; text: string };

export type WorkerIn = { type: "init" } | ({ type: "run"; id: number } & Required<Pick<RunRequest, "code">> & RunRequest);

export type WorkerOut =
  | { type: "progress"; progress: number; label: string }
  | { type: "ready" }
  | { type: "init-error"; message: string }
  | { type: "output"; id: number; events: OutputEvent[] }
  | { type: "judge"; id: number; event: JudgeEvent }
  | { type: "result"; id: number; result: RunResult };
