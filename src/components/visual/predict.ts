/**
 * Predict-mode questions for the "Picture it" scenes, plus the wrong-but-tempting options both
 * players use. Everything works on display text, the way Python shows values: 42, 'milk', [1, 2].
 */
import type { CodePanel, Panel, SceneFrame, Shown } from "@/content/visual";

export interface SceneQuestion {
  /** e.g. "What will `total` be?" (inline code allowed). */
  prompt: string;
  answer: string;
  options: string[];
  /** The value before the step, when there was one. */
  before: string | null;
  /** The code line that runs next, if the scene shows code. */
  line?: { n: number; text: string };
}

const show = (v: Shown | undefined) => (v === undefined ? "" : String(v));

function rng(seed: number) {
  let s = (seed * 2654435761) >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return (s >>> 0) / 4294967296;
  };
}

const NUM = /^-?\d+(\.\d+)?$/;

function fmt(n: number, like: string) {
  if (like.includes(".")) return Number.isInteger(n) ? n.toFixed(1) : String(Math.round(n * 1000) / 1000);
  return String(Math.round(n));
}

/** Split "[1, 'a, b', (2, 3)]" into its top-level items, or null if it isn't a list/tuple/set literal. */
export function splitLiteral(text: string): { open: string; close: string; items: string[] } | null {
  const t = text.trim();
  const open = t[0];
  const close = t[t.length - 1];
  if (!((open === "[" && close === "]") || (open === "(" && close === ")") || (open === "{" && close === "}"))) return null;
  const body = t.slice(1, -1);
  if (!body.trim()) return { open, close, items: [] };
  const items: string[] = [];
  let depth = 0;
  let quote = "";
  let cur = "";
  for (let i = 0; i < body.length; i++) {
    const ch = body[i];
    if (quote) {
      cur += ch;
      if (ch === "\\") cur += body[++i] ?? "";
      else if (ch === quote) quote = "";
      continue;
    }
    if (ch === "'" || ch === '"') quote = ch;
    else if ("([{".includes(ch)) depth++;
    else if (")]}".includes(ch)) depth--;
    if (ch === "," && depth === 0) {
      items.push(cur.trim());
      cur = "";
    } else cur += ch;
  }
  if (cur.trim()) items.push(cur.trim());
  // A dict literal ("k: v") isn't a list of values: leave it alone.
  if (open === "{" && items.some((x) => /^[^'"]*:/.test(x) || /^(['"]).*?\1\s*:/.test(x))) return null;
  return { open, close, items };
}

const join = (open: string, close: string, items: string[]) => (open === "(" && items.length === 1 ? `(${items[0]},)` : `${open}${items.join(", ")}${close}`);

/**
 * Up to three believable wrong answers for `answer`, then the answer, shuffled.
 * `before` is the old value (the classic "nothing changed" guess); `seen` are other values on screen.
 * Returns null when there aren't at least two distinct options.
 */
export function buildOptions(answer: string, before: string | null, seen: string[], seed: number, min = 2): string[] | null {
  const opts = new Set<string>([answer]);
  const add = (s: string | null | undefined) => {
    if (s !== null && s !== undefined && s !== "" && opts.size < 4 && s.length <= 48) opts.add(s);
  };
  const lit = splitLiteral(answer);
  if (answer === "True" || answer === "False") {
    add(answer === "True" ? "False" : "True");
    add(before);
  } else if (NUM.test(answer)) {
    const n = Number(answer);
    const o = before !== null && NUM.test(before) ? Number(before) : null;
    add(before);
    if (o !== null && o !== n) add(fmt(n + (n - o), answer));
    add(fmt(n + 1, answer));
    add(fmt(n - 1, answer));
    add(fmt(n * 2, answer));
  } else if (lit && lit.items.length > 0) {
    const { open, close, items } = lit;
    add(before);
    if (items.length >= 2) {
      add(join(open, close, [...items].reverse()));
      add(join(open, close, [...items.slice(0, -2), items[items.length - 1], items[items.length - 2]]));
      add(join(open, close, items.slice(0, -1)));
    }
    add(join(open, close, [...items, items[items.length - 1]]));
    // A nested list where a flat one was meant (append vs extend).
    if (items.length >= 2) add(join(open, close, [...items.slice(0, -1), `[${items[items.length - 1]}]`]));
  } else if (/\d/.test(answer)) {
    // Output text with a number in it ("Total: 50", "Rs 2,300"): change the last number, keeping its style.
    add(before);
    const m = [...answer.matchAll(/-?\d{1,3}(?:,\d{3})+(?:\.\d+)?|-?\d+(?:\.\d+)?/g)].pop()!;
    const raw = m[0];
    const commas = raw.includes(",");
    const n = Number(raw.replace(/,/g, ""));
    const at = m.index ?? 0;
    const swap = (k: number) => {
      if (k < 0 && n >= 0) return null;
      const text = commas ? k.toLocaleString("en-US", { maximumFractionDigits: 3 }) : fmt(k, raw);
      return answer.slice(0, at) + text + answer.slice(at + raw.length);
    };
    for (const s of seen) if (NUM.test(s) && Number(s) !== n) add(swap(Number(s)));
    add(swap(n + 1));
    add(swap(n - 1));
    add(swap(n * 2));
  } else {
    add(before);
    for (const s of seen) if (s !== answer && (s[0] === answer[0] || !/^['"]/.test(answer))) add(s);
    if (/^['"].{3,}['"]$/.test(answer)) {
      const q = answer[0];
      const body = answer.slice(1, -1);
      add(q + body.slice(0, -1) + q);
      add(q + body.toUpperCase() + q);
    }
    if (min <= 2) add("None");
  }
  if (opts.size < min) return null;
  const options = [...opts];
  const r = rng(seed);
  for (let j = options.length - 1; j > 0; j--) {
    const k = Math.floor(r() * (j + 1));
    [options[j], options[k]] = [options[k], options[j]];
  }
  return options;
}

function byId<T extends Panel["kind"]>(f: SceneFrame, kind: T) {
  const m = new Map<string, Extract<Panel, { kind: T }>>();
  for (const p of f.panels) if (p.kind === kind) m.set(p.id, p as Extract<Panel, { kind: T }>);
  return m;
}

/** Every simple value visible in a frame, for distractors. */
function valuesIn(f: SceneFrame): string[] {
  const out: string[] = [];
  for (const p of f.panels) {
    if (p.kind === "vars") for (const it of p.items) if (it.value !== undefined) out.push(show(it.value));
    if (p.kind === "table") for (const r of p.rows) out.push(show(r.v));
  }
  return out;
}

/**
 * The question to ask before stepping from frame i to i+1: a name or dict key whose value is about
 * to change (or appear), else the next printed line. Null when the step changes nothing guessable.
 */
export function sceneQuestion(frames: SceneFrame[], i: number): SceneQuestion | null {
  const cur = frames[i];
  const nxt = frames[i + 1];
  if (!cur || !nxt) return null;
  const code = [...byId(nxt, "code").values()][0] as CodePanel | undefined;
  const was = code ? (byId(cur, "code").get(code.id) as CodePanel | undefined) : undefined;
  // Name the line only when the step runs exactly that one line (a step can cover several).
  const line =
    code?.line && was?.line && code.line === was.line + 1 && code.code === was.code
      ? { n: code.line, text: code.code.split("\n")[code.line - 1]?.trim() ?? "" }
      : undefined;
  const seen = [...valuesIn(cur), ...valuesIn(nxt)];
  const seed = i + 1 + frames.length * 7;

  const curVars = byId(cur, "vars");
  for (const [id, p] of byId(nxt, "vars")) {
    const old = curVars.get(id);
    for (const it of p.items) {
      if (it.value === undefined || it.to) continue;
      const was = old?.items.find((x) => x.name === it.name);
      const before = was && was.value !== undefined && !was.to ? show(was.value) : null;
      if (before === show(it.value)) continue;
      const answer = show(it.value);
      const options = buildOptions(answer, before, seen, seed);
      if (options) return { prompt: before === null ? `What will the new name \`${it.name}\` hold?` : `What will \`${it.name}\` be?`, answer, options, before, line };
    }
  }

  const curTables = byId(cur, "table");
  for (const [id, p] of byId(nxt, "table")) {
    const old = curTables.get(id);
    for (const r of p.rows) {
      const was = old?.rows.find((x) => show(x.k) === show(r.k));
      const before = was ? show(was.v) : null;
      if (before === show(r.v)) continue;
      const answer = show(r.v);
      const options = buildOptions(answer, before, seen, seed);
      // Real dict keys "map to" a value; tables of expressions ("ord('a')" → 97) "give" one.
      const key = show(r.k);
      const isKey = typeof r.k === "number" || /^(['"]).*\1$/.test(key) || /^\w+$/.test(key);
      if (options) return { prompt: `What will \`${key}\` ${isKey ? "map to" : "give"}?`, answer, options, before, line };
    }
  }

  const curRows = byId(cur, "row");
  for (const [id, p] of byId(nxt, "row")) {
    const old = curRows.get(id);
    if (!old) continue;
    const label = p.title ? `\`${p.title}\`` : "the row";
    // A pointer that moves: "Which index will `mid` point at?"
    for (const [name, at] of Object.entries(p.pointers ?? {})) {
      const was = old.pointers?.[name];
      if (was === undefined || was === at) continue;
      const options = buildOptions(String(at), String(was), Object.values(p.pointers ?? {}).map(String), seed)?.filter((o) => Number(o) >= 0 && Number(o) <= p.cells.length);
      if (options && options.length >= 2 && options.includes(String(at))) return { prompt: `Which index will \`${name}\` point at?`, answer: String(at), options, before: String(was), line };
    }
    // One or two cells change (a write or a swap): what will the whole row look like?
    if (old.cells.length === p.cells.length && p.cells.length >= 2 && p.cells.length <= 8) {
      const changed = p.cells.filter((c, k) => show(c) !== show(old.cells[k])).length;
      if (changed >= 1 && changed <= 2) {
        const answer = `[${p.cells.map(show).join(", ")}]`;
        const before = `[${old.cells.map(show).join(", ")}]`;
        const options = buildOptions(answer, before, [], seed);
        if (options) return { prompt: `What will ${label} look like?`, answer, options, before: null, line };
      }
    }
  }

  const curOut = byId(cur, "output");
  for (const [id, p] of byId(nxt, "output")) {
    const had = curOut.get(id)?.lines.length ?? 0;
    if (p.lines.length > had) {
      const answer = p.lines[had];
      // Printed lines need real alternatives, not just "None".
      const options = buildOptions(answer, null, seen, seed, 3);
      if (options) return { prompt: "What gets printed next?", answer, options, before: null, line };
    }
  }
  return null;
}

/**
 * The steps where playing stops for a quiz when Predict is off: 1 to 3 of them, spread through the
 * scene, fewer when Bindu already asks the learner something ("B?: " lines). Never on a step where
 * Bindu asks: one stop per step is plenty.
 */
export function quizSteps(frames: SceneFrame[], questions: (SceneQuestion | null)[]): Set<number> {
  const asks = frames.map((f) => (f.chat ?? []).some((c) => c.ask));
  const candidates = questions.flatMap((q, k) => (q && !asks[k] ? [k] : []));
  const total = frames.length <= 3 ? 1 : frames.length <= 6 ? 2 : 3;
  const want = Math.min(candidates.length, Math.max(1, total - asks.filter(Boolean).length));
  const out = new Set<number>();
  for (let j = 0; j < want; j++) out.add(candidates[Math.floor(((j + 0.5) * candidates.length) / want)]);
  return out;
}
