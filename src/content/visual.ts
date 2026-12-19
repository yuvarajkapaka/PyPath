/**
 * Scene visuals: a step-by-step picture that explains a topic. Used by every Python lesson ("Picture it")
 * and by DSA concepts. Each frame is a caption plus a few panels; a panel keeps its `id` from frame to
 * frame, so its contents animate instead of jumping. Values are display text: write strings the way
 * Python shows them, e.g. "'milk'".
 *
 * `npm run check:visuals` checks every visual (shape, indexes in range, frame count).
 */
import type { ChatLine } from "./chat.ts";

export type Shown = string | number;

/** "none" = plain (e.g. to stop a stack from lighting its top item). */
export type Tone = "hi" | "ok" | "bad" | "dim" | "none";

interface PanelBase {
  /** Stable across frames, unique within a frame. */
  id: string;
  title?: string;
}

/** Name tags pointing at values. `to` points at a shared object instead (aliasing), drawn as a matching badge. */
export interface VarsPanel extends PanelBase {
  kind: "vars";
  items: { name: string; value?: Shown; to?: string; type?: string; tone?: Tone }[];
  /** Objects that several names can share, e.g. one list two names point at. */
  objects?: { id: string; value: Shown; type?: string; tone?: Tone }[];
}

/** A row of cells (list, string, array, queue) with highlights and pointer arrows. */
export interface RowPanel extends PanelBase {
  kind: "row";
  cells: Shown[];
  /** Optional identity per cell, so items slide when they move (sorting, inserting). */
  keys?: (string | number)[];
  hi?: number[];
  ok?: number[];
  bad?: number[];
  dim?: number[];
  pointers?: Record<string, number>;
  /** Show indexes under the cells (default true). Negative indexes too with "both". */
  indexes?: boolean | "both";
}

/** key → value rows: dictionaries, hash maps, counters, lookup tables. */
export interface TablePanel extends PanelBase {
  kind: "table";
  head?: [string, string];
  rows: { k: Shown; v: Shown; tone?: Tone }[];
}

/** A vertical stack, top first: the call stack, a stack data structure, frames of recursion. */
export interface StackPanel extends PanelBase {
  kind: "stack";
  items: { label: string; detail?: string; tone?: Tone }[];
}

/** What the program printed so far. */
export interface OutputPanel extends PanelBase {
  kind: "output";
  lines: string[];
}

/** A short piece of code; `line` (1-based) is the line running now. */
export interface CodePanel extends PanelBase {
  kind: "code";
  code: string;
  line?: number;
  /** Other lines to mark softly. */
  marks?: number[];
}

/** A linked list: nodes joined by arrows, ending in None. */
export interface ChainPanel extends PanelBase {
  kind: "chain";
  nodes: { v: Shown; key?: string | number; tone?: Tone }[];
  pointers?: Record<string, number>;
  doubly?: boolean;
  /** Draw a final "None" (default true). */
  none?: boolean;
  /** Index the last node points back to (a cycle). */
  cycleTo?: number;
}

/** A binary tree in heap order: index i has children 2i+1 and 2i+2; null = no node. Up to 5 levels. */
export interface TreePanel extends PanelBase {
  kind: "tree";
  nodes: (Shown | null)[];
  hi?: number[];
  ok?: number[];
  bad?: number[];
  dim?: number[];
  /** Small text under a node (by index), e.g. a height or a visit order. */
  labels?: Record<number, string>;
}

/** Nodes at x/y positions (0–100) joined by edges. */
export interface GraphPanel extends PanelBase {
  kind: "graph";
  /** `side` places the label (default "below"); pick a side with no edges. */
  nodes: { id: string; x: number; y: number; label?: string; side?: "above" | "below" | "left" | "right"; tone?: Tone }[];
  edges: { a: string; b: string; w?: Shown; tone?: Tone }[];
  directed?: boolean;
}

/** A 2D table of cells: matrices, DP tables, grids. */
export interface GridPanel extends PanelBase {
  kind: "grid";
  cells: Shown[][];
  hi?: [number, number][];
  ok?: [number, number][];
  bad?: [number, number][];
  dim?: [number, number][];
  rowLabels?: Shown[];
  colLabels?: Shown[];
}

/** Nested boxes: scopes (LEGB), a class and its objects, a module, a with-block. */
export interface Box {
  label: string;
  /** Lines shown inside, e.g. "x = 5". */
  items?: string[];
  children?: Box[];
  tone?: Tone;
}
export interface BoxesPanel extends PanelBase {
  kind: "boxes";
  boxes: Box[];
}

/** Steps joined by arrows: a pipeline, a decision, data moving through functions. */
export interface FlowPanel extends PanelBase {
  kind: "flow";
  steps: { label: string; sub?: string; tone?: Tone }[];
  /** "row" (default) wraps on small screens; "col" stacks top to bottom. */
  dir?: "row" | "col";
}

/** A short callout, e.g. a rule of thumb or a cost. */
export interface NotePanel extends PanelBase {
  kind: "note";
  text: string;
  tone?: Tone;
}

export type Panel =
  | VarsPanel
  | RowPanel
  | TablePanel
  | StackPanel
  | OutputPanel
  | CodePanel
  | ChainPanel
  | TreePanel
  | GraphPanel
  | GridPanel
  | BoxesPanel
  | FlowPanel
  | NotePanel;

export interface SceneFrame {
  /** One or two plain sentences; `code` and **bold** work. */
  caption: string;
  panels: Panel[];
  /** What the buddies say at this step (see chat.ts). Without it, Mithu reads the caption. */
  chat?: ChatLine[];
}

export interface SceneVisual {
  kind: "scene";
  title: string;
  frames: SceneFrame[];
}
