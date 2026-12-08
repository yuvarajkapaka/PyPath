import type { SceneVisual } from "../../content/visual.ts";
/**
 * Content for one DSA problem or concept. One file per item: src/data/dsa/content/sNN/<id>.ts
 * Everything is written in PyPath's own words (never copied from takeuforward, LeetCode or GeeksforGeeks).
 */

export type JudgeMode = "exact" | "unordered" | "unordered-nested" | "float" | "custom" | "inplace" | "stdout" | "ops";
export type Convert = "list" | "tree" | "dll" | "random-list";

export interface DsaTest {
  /** The argument list as Python source, e.g. "[2, 7, 11, 15], 9". Helpers like build_list() work here. */
  args?: string;
  /** Python code that sets `args` (a tuple): for big generated inputs. `random` is seeded per test. */
  gen?: string;
  /** Python source for the expected answer. Leave out to let the reference solution compute it. */
  expected?: string;
  /** Visible tests show input, expected and output. The rest are hidden (UI only). */
  visible?: boolean;
  /** A big input that only passes with the expected time complexity. */
  large?: boolean;
  /** What the test is about, shown even when hidden: "edge case – empty array". */
  note: string;
}

export interface JudgeSpec {
  mode: JudgeMode;
  /** Function to call (or, for "ops", the class to build). */
  fn?: string;
  cls?: string;
  /** Turn the result (or, for "inplace", the argument) into a plain list before comparing. */
  convert?: Convert;
  /** "float": allowed difference (relative for big numbers). Default 1e-6. */
  tol?: number;
  /** "inplace": which argument to inspect (default 0), or several of them (compared as a list). */
  arg?: number | number[];
  /** "inplace": the function returns k, and only the first k items of the argument are compared. */
  /** The answer must be built from new nodes (deep-copy problems). */
  fresh?: boolean;
  prefix?: boolean;
  /** "custom": Python code defining check(args, result, expected) -> True, or a message saying what's wrong. */
  checker?: string;
  /** Optional Python run once before the tests (helpers for building args). */
  setup?: string;
  /** Per-test time limit on a typical laptop in the browser. Default 2000; scaled for slower devices. */
  timeLimitMs?: number;
  /** The time complexity the problem needs, e.g. "O(n log n)". */
  complexity?: string;
  /** The reference (optimal) solution. Computes `expected` for tests that don't give one. */
  reference: string;
  tests: DsaTest[];
}

export interface Approach {
  name: "Brute" | "Better" | "Optimal";
  /** The idea in plain English, a few short sentences. */
  idea: string[];
  code: string;
  time: string;
  space: string;
  /** Why it beats the previous approach. */
  why?: string;
  /** verify:dsa checks this approach is really too slow for the large tests. */
  mustTLE?: boolean;
}

export interface ProblemContent {
  id: string;
  kind?: "problem";
  /** One-line real-world story: "You run a shop and want to know…" */
  story: string;
  /** The clear task, in short paragraphs (Markdown-lite: `code`, **bold**). */
  task: string[];
  examples: { input: string; output: string; why: string }[];
  constraints: string[];
  starter: string;
  judge: JudgeSpec;
  hints: [string, string, string];
  /** Brute → Better → Optimal, the way the sheet teaches. */
  approaches: Approach[];
  /** Small custom input for "Visualize my code", as an args string (default: the first example's args). */
  vizInput?: string;
  /** Python lines to run after the learner's code when visualizing ("ops" problems), instead of a single call. */
  vizCall?: string;
}

/** One frame of a pre-scripted concept animation: a row of cells with pointers and a caption. */
export interface VisualFrame {
  cells: (string | number)[];
  /** Cell indexes to light up. */
  highlight?: number[];
  /** Cell indexes to dim (e.g. ruled out by binary search). */
  dim?: number[];
  /** Pointer name → cell index, drawn as arrows under the cells. */
  pointers?: Record<string, number>;
  caption: string;
}

export type ConceptVisual = FramesConceptVisual | SceneVisual;

/** The original one-row animation. New visuals use the richer SceneVisual (src/content/visual.ts). */
export interface FramesConceptVisual {
  kind: "frames";
  title: string;
  frames: VisualFrame[];
}

export interface ConceptQuestion {
  question: string;
  code?: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface ConceptContent {
  id: string;
  kind: "concept";
  /** Always open with a real-world example, never a definition. */
  story: { title: string; text: string[] };
  /** The idea itself, 2–3 short paragraphs. */
  idea: string[];
  visual?: ConceptVisual;
  /** 3–5 key points. */
  keyPoints: string[];
  mistakes: { title: string; text: string }[];
  /** The reusable pattern, as code. */
  template: { title: string; code: string; note?: string };
  quiz: [ConceptQuestion, ConceptQuestion, ConceptQuestion];
  /** Step primers only: every problem of the step, grouped by the technique that solves it. */
  guide?: PrimerGuide;
}

/** A step primer's "problems in this step" map: which technique each problem uses, and its key trick. */
export interface PrimerGuide {
  intro?: string;
  groups: { technique: string; text?: string; problems: { id: string; tip: string }[] }[];
}

export type DsaContent = ProblemContent | ConceptContent;

export function isConcept(c: DsaContent): c is ConceptContent {
  return c.kind === "concept";
}

/** The part of a spec the Python judge needs (no approaches). */
export function toPythonSpec(judge: JudgeSpec, visibleOnly = false): JudgeSpec {
  return visibleOnly ? { ...judge, tests: judge.tests.filter((t) => t.visible) } : judge;
}
