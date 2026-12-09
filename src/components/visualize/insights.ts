import type { TraceFrame, TraceStep, TraceValue } from "@/python/protocol";
import { valueKey } from "./ValueView";
import { buildOptions } from "@/components/visual/predict";

/**
 * Small readings of a recorded run that the player shows next to the variables:
 * which names share one object, what the last line changed, and Predict-mode questions.
 */

const isCallable = (v: TraceValue) => v.t === "function" || v.t === "type" || v.t === "builtin_function_or_method";
const isSimple = (v: TraceValue) => v.r !== undefined && !isCallable(v) && !v.items && !v.pairs;

// ---------------------------------------------------------------------------
// Shared objects: two names, one list
// ---------------------------------------------------------------------------

export interface Shared {
  /** 0..3, picks the colour that ties the names together. */
  tone: number;
  /** The other names pointing at the same object, e.g. ["a", "nums (in Global variables)"]. */
  others: string[];
}

function where(f: TraceFrame) {
  return f.name === "<module>" ? "global" : `${f.name}()`;
}

/** For each frame, the variables that share their object with another variable at this step. */
export function sharedObjects(step: TraceStep): Record<string, Shared>[] {
  const byId = new Map<number, { fi: number; name: string }[]>();
  step.stack.forEach((f, fi) => {
    for (const [name, v] of Object.entries(f.vars)) {
      if (v.id === undefined) continue;
      const list = byId.get(v.id) ?? [];
      list.push({ fi, name });
      byId.set(v.id, list);
    }
  });
  const out: Record<string, Shared>[] = step.stack.map(() => ({}));
  let tone = 0;
  for (const holders of byId.values()) {
    if (holders.length < 2) continue;
    const t = tone++ % 4;
    for (const h of holders) {
      const others = holders
        .filter((o) => o !== h)
        .map((o) => (o.fi === h.fi ? o.name : `${o.name} in ${where(step.stack[o.fi])}`));
      out[h.fi][h.name] = { tone: t, others };
    }
  }
  return out;
}

export function kindOf(v: TraceValue): string {
  if (v.obj) return "object";
  if (v.t === "dict") return "dictionary";
  return v.t;
}

// ---------------------------------------------------------------------------
// What the last line changed
// ---------------------------------------------------------------------------

function shortVal(v: TraceValue): string {
  if (v.r !== undefined) return v.r.length > 24 ? v.r.slice(0, 22) + "…" : v.r;
  if (v.items) return v.items.length === 0 && !v.more ? (v.t === "list" ? "[]" : `empty ${v.t}`) : `a ${v.t} of ${v.items.length + (v.more ?? 0)}`;
  if (v.pairs) return v.obj ? `a ${v.t}` : `a dictionary of ${v.pairs.length + (v.more ?? 0)}`;
  return v.t;
}

/**
 * Plain words for what changed in the running function between two steps, e.g.
 * "total went from 3 to 6 · i is new: 2". Empty when nothing changed or the steps are in different calls.
 */
export function changeSummary(step: TraceStep, prev: TraceStep | undefined): string {
  if (!prev || step.event !== "line") return "";
  const a = prev.stack[prev.stack.length - 1];
  const b = step.stack[step.stack.length - 1];
  if (!a || !b || a.name !== b.name || prev.stack.length !== step.stack.length) return "";
  const parts: string[] = [];
  // Names sharing one object that changed in place are reported once: "the list a and b share".
  const inPlace = new Map<number, string[]>();
  for (const [k, v] of Object.entries(b.vars)) {
    const old = a.vars[k];
    if (old && v.id !== undefined && old.id === v.id && valueKey(old) !== valueKey(v)) inPlace.set(v.id, [...(inPlace.get(v.id) ?? []), k]);
  }
  const told = new Set<number>();
  for (const [k, v] of Object.entries(b.vars)) {
    if (isCallable(v)) continue;
    const old = a.vars[k];
    if (!old) parts.push(`${k} is new: ${shortVal(v)}`);
    else if (valueKey(old) !== valueKey(v)) {
      if (old.id !== undefined && old.id === v.id) {
        if (told.has(v.id)) continue;
        told.add(v.id);
        const names = inPlace.get(v.id) ?? [k];
        parts.push(names.length > 1 ? `the ${kindOf(v)} ${names.slice(0, -1).join(", ")} and ${names[names.length - 1]} share was changed in place` : `${k} was changed in place`);
      }
      else if (isSimple(old) && isSimple(v)) parts.push(`${k} went from ${shortVal(old)} to ${shortVal(v)}`);
      else parts.push(`${k} is now ${shortVal(v)}`);
    }
  }
  for (const k of Object.keys(a.vars)) if (!(k in b.vars) && !isCallable(a.vars[k])) parts.push(`${k} was deleted`);
  if (parts.length > 3) return parts.slice(0, 3).join(" · ") + ` · +${parts.length - 3} more`;
  return parts.join(" · ");
}

// ---------------------------------------------------------------------------
// Predict mode
// ---------------------------------------------------------------------------

export interface Question {
  name: string;
  /** The line about to run. */
  line: number;
  answer: string;
  options: string[];
  /** The value before the line runs ("new" when the variable doesn't exist yet). */
  before: string | null;
}

function rng(seed: number) {
  let s = (seed * 2654435761) >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return (s >>> 0) / 4294967296;
  };
}

function numeric(r: string) {
  return /^-?\d+(\.\d+)?$/.test(r) ? Number(r) : null;
}

function fmt(n: number, like: string) {
  if (like.includes(".")) return Number.isInteger(n) ? n.toFixed(1) : String(Math.round(n * 1000) / 1000);
  return String(Math.round(n));
}

/**
 * The question to ask before running step i → i+1: what will a variable that's about to change hold?
 * Only simple values (numbers, text, True/False, None), in the same running call.
 */
export function questionAt(steps: TraceStep[], i: number): Question | null {
  const cur = steps[i];
  const nxt = steps[i + 1];
  if (!cur || !nxt || cur.event !== "line" || nxt.stack.length !== cur.stack.length) return null;
  const a = cur.stack[cur.stack.length - 1];
  const b = nxt.stack[nxt.stack.length - 1];
  if (!a || !b || a.name !== b.name) return null;
  let pick: [string, TraceValue] | null = null;
  for (const [k, v] of Object.entries(b.vars)) {
    if (!isSimple(v)) continue;
    const old = a.vars[k];
    if (old && valueKey(old) === valueKey(v)) continue;
    pick = [k, v];
    break;
  }
  if (!pick) return listQuestion(a, b, cur.line, i);
  const [name, v] = pick;
  const answer = v.r!;
  const oldV = a.vars[name];
  const before = oldV && isSimple(oldV) ? oldV.r! : null;

  const opts = new Set<string>([answer]);
  const add = (s: string | null | undefined) => {
    if (s !== null && s !== undefined && opts.size < 4 && s.length <= 40) opts.add(s);
  };
  const n = numeric(answer);
  if (v.t === "bool") {
    add(answer === "True" ? "False" : "True");
  } else if (n !== null) {
    const o = before !== null ? numeric(before) : null;
    add(before);
    if (o !== null && o !== n) add(fmt(n + (n - o), answer));
    add(fmt(n + 1, answer));
    add(fmt(n - 1, answer));
    add(fmt(n * 2, answer));
  } else {
    add(before);
    // Other text values the learner can see, then small edits of the answer.
    for (const w of Object.values(b.vars)) if (w.t === v.t && w.r && w !== v) add(w.r);
    if (v.t === "str" && answer.length > 3) {
      const q = answer[0];
      const body = answer.slice(1, -1);
      add(q + body.slice(0, -1) + q);
      add(q + body + body.slice(-1) + q);
    }
    add("None");
  }
  if (opts.size < 2) return null;
  const options = [...opts];
  const r = rng(i + 1);
  for (let j = options.length - 1; j > 0; j--) {
    const k = Math.floor(r() * (j + 1));
    [options[j], options[k]] = [options[k], options[j]];
  }
  return { name, line: cur.line, answer, options, before };
}

/** A short list or tuple of simple values as Python shows it, e.g. [3, 'a', True]; null otherwise. */
function literal(v: TraceValue | undefined): string | null {
  if (!v || !v.items || v.more || v.items.length > 8 || (v.t !== "list" && v.t !== "tuple")) return null;
  if (!v.items.every(isSimple)) return null;
  const parts = v.items.map((x) => x.r!);
  if (v.t === "tuple") return parts.length === 1 ? `(${parts[0]},)` : `(${parts.join(", ")})`;
  return `[${parts.join(", ")}]`;
}

/** Predict for lists: what will a short list look like after this line (append, pop, sort, swap...)? */
function listQuestion(a: TraceFrame, b: TraceFrame, line: number, i: number): Question | null {
  for (const [name, v] of Object.entries(b.vars)) {
    const answer = literal(v);
    if (answer === null) continue;
    const old = a.vars[name];
    if (old && valueKey(old) === valueKey(v)) continue;
    const before = literal(old);
    if (before === answer) continue;
    const options = buildOptions(answer, before, [], i + 1);
    if (options) return { name, line, answer, options, before };
  }
  return null;
}
