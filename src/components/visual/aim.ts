/**
 * Where Mithu points while talking. Every part of a scene that can be pointed at has an address
 * ("mem/v:price"), which the panels put on the screen as `data-at`. Words are matched with those parts:
 * saying `price` points at the name tag, "line 3" at the code line. Pure, so `npm run check:talks` can test it.
 */
import type { Box, Panel, Tone } from "../../content/visual.ts";
import { tokenize } from "../../lib/speech/speakable.ts";

export interface Anchor {
  at: string;
  /** What this part says on the screen. */
  texts: string[];
  kind: Panel["kind"];
  /** Highlighted in this step: preferred when several parts match. */
  lit: boolean;
  dim: boolean;
  /** Code lines and row cells can be named by number. */
  n?: number;
}

const isLit = (t?: Tone) => t === "hi" || t === "ok" || t === "bad";

export function anchors(panels: Panel[]): Anchor[] {
  const out: Anchor[] = [];
  for (const p of panels) {
    const add = (sub: string, texts: (string | number | undefined)[], lit = false, dim = false, n?: number) =>
      out.push({ at: `${p.id}/${sub}`, texts: texts.filter((t) => t !== undefined && t !== "").map(String), kind: p.kind, lit, dim, n });
    const marks = (q: { hi?: number[]; ok?: number[]; bad?: number[]; dim?: number[] }, k: number) =>
      [!!(q.hi?.includes(k) || q.ok?.includes(k) || q.bad?.includes(k)), !!q.dim?.includes(k)] as const;
    switch (p.kind) {
      case "vars":
        for (const it of p.items) {
          add(`n:${it.name}`, [it.name], isLit(it.tone), it.tone === "dim");
          add(`v:${it.name}`, [it.value, it.type], isLit(it.tone), it.tone === "dim");
        }
        for (const o of p.objects ?? []) add(`o:${o.id}`, [o.value, o.type], true);
        break;
      case "row":
        p.cells.forEach((c, k) => {
          const named = Object.entries(p.pointers ?? {}).filter(([, at]) => at === k);
          add(`c:${k}`, [c, ...named.map(([name]) => name)], ...marks(p, k), k);
        });
        break;
      case "table":
        p.rows.forEach((r, k) => {
          add(`k:${k}`, [r.k], isLit(r.tone), r.tone === "dim");
          add(`v:${k}`, [r.v], isLit(r.tone), r.tone === "dim");
        });
        break;
      case "stack":
        p.items.forEach((it, k) => add(`i:${k}`, [it.label, it.detail, ...(it.detail?.split(/\s{2,}/) ?? [])], isLit(it.tone) || (k === 0 && it.tone === undefined), it.tone === "dim"));
        break;
      case "output":
        p.lines.forEach((l, k) => add(`l:${k}`, [l], k === p.lines.length - 1));
        break;
      case "code":
        p.code.replace(/\n$/, "").split("\n").forEach((l, k) => add(`l:${k + 1}`, [l.trim()], p.line === k + 1, false, k + 1));
        break;
      case "chain":
        p.nodes.forEach((n, k) => {
          const named = Object.entries(p.pointers ?? {}).filter(([, at]) => at === k);
          add(`c:${k}`, [n.v, ...named.map(([name]) => name)], isLit(n.tone), n.tone === "dim", k);
        });
        if (p.none !== false && p.cycleTo === undefined) add("none", ["None", ...Object.entries(p.pointers ?? {}).filter(([, at]) => at >= p.nodes.length).map(([name]) => name)], Object.values(p.pointers ?? {}).some((at) => at >= p.nodes.length));
        break;
      case "tree":
        p.nodes.forEach((v, k) => {
          if (v !== null && v !== undefined) add(`c:${k}`, [v, p.labels?.[k]], ...marks(p, k));
        });
        break;
      case "graph":
        for (const n of p.nodes) add(`c:${n.id}`, [n.id, n.label], isLit(n.tone), n.tone === "dim");
        break;
      case "grid": {
        const has = (list: [number, number][] | undefined, r: number, c: number) => !!list?.some(([a, b]) => a === r && b === c);
        p.colLabels?.forEach((l, c) => add(`h:${c}`, [l]));
        p.rowLabels?.forEach((l, r) => add(`r:${r}`, [l]));
        p.cells.forEach((row, r) => row.forEach((v, c) => add(`c:${r},${c}`, [v], has(p.hi, r, c) || has(p.ok, r, c) || has(p.bad, r, c), has(p.dim, r, c))));
        break;
      }
      case "boxes": {
        const walk = (b: Box, path: string) => {
          add(`b:${path}`, [b.label], isLit(b.tone), b.tone === "dim");
          b.items?.forEach((t, k) => add(`b:${path}#${k}`, [t], isLit(b.tone), b.tone === "dim"));
          b.children?.forEach((c, k) => walk(c, `${path}.${k}`));
        };
        p.boxes.forEach((b, k) => walk(b, String(k)));
        break;
      }
      case "flow":
        p.steps.forEach((s, k) => add(`s:${k}`, [s.label, s.sub], isLit(s.tone), s.tone === "dim"));
        break;
      case "note":
        add("t", [p.text], isLit(p.tone));
        break;
    }
    if (p.title) out.push({ at: p.id, texts: [p.title], kind: p.kind, lit: false, dim: false });
  }
  return out;
}

/** Where to look when the words don't say: the highlighted part, else the running line, else the first thing. */
export function restAim(panels: Panel[]): string | null {
  const all = anchors(panels);
  const lit = all.filter((a) => a.lit);
  return (lit.find((a) => a.kind !== "code" && a.kind !== "output") ?? lit.find((a) => a.kind === "code") ?? lit[0] ?? all[0])?.at ?? null;
}

const bare = (s: string) =>
  s
    .trim()
    .replace(/^[rf]?(["'])(.*)\1$/s, "$2")
    .toLowerCase();

/** Everyday words that also happen to be labels or values somewhere. */
const COMMON = new Set("the and for not with but you are was its has can all now one two more each then them this that into from just only get use yes name names names: value item items list call first last true false none".split(" "));

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const within = (text: string, part: string) => new RegExp(`(?<![\\p{L}\\p{N}_])${esc(part)}(?![\\p{L}\\p{N}_])`, "iu").test(text);

function best(found: Anchor[]): string | null {
  if (!found.length) return null;
  const score = (a: Anchor) => (a.lit ? 4 : 0) - (a.dim ? 2 : 0);
  return found.reduce((x, y) => (score(y) > score(x) ? y : x)).at;
}

function aimCode(src: string, all: Anchor[], deep = true): string | null {
  const s = src.trim();
  const exact = best(all.filter((a) => a.texts.includes(s))) ?? best(all.filter((a) => a.texts.some((t) => bare(t) === bare(s))));
  if (exact) return exact;
  if (/[\p{L}\p{N}]/u.test(s)) {
    const around = all.filter((a) => a.texts.some((t) => (/^[\p{L}\p{N}_]/u.test(s) && /[\p{L}\p{N}_]$/u.test(s) ? within(t, s) : t.includes(s))));
    const tight = around.filter((a) => a.kind !== "note");
    const hit = best(tight.length ? tight : around);
    if (hit) return hit;
  }
  if (!deep) return null;
  // `append("tea")` → the tea; `gst_price(100, 5)` → gst_price.
  for (const m of s.matchAll(/"([^"]+)"|'([^']+)'/g)) {
    const hit = best(all.filter((a) => a.texts.some((t) => bare(t) === (m[1] ?? m[2]).toLowerCase())));
    if (hit) return hit;
  }
  const word = /^\.?([\p{L}_][\p{L}\p{N}_]*)/u.exec(s)?.[1];
  return word && word !== s && word.length > 1 ? aimCode(word, all, false) : null;
}

/** For each word (token) of a line, the part of the picture it names, or null. */
export function aimWords(text: string, panels: Panel[], pins: Record<number, string> = {}): (string | null)[] {
  const all = anchors(panels);
  const tokens = tokenize(text);
  const word = (i: number) => (tokens[i]?.kind === "code" ? "" : (tokens[i]?.text ?? "").replace(/^[^\p{L}\p{N}−-]+|[^\p{L}\p{N}]+$/gu, ""));
  const numbered = (kinds: Panel["kind"][], n: number) => best(all.filter((a) => kinds.includes(a.kind) && a.n === n));
  return tokens.map((t, i) => {
    if (pins[i]) return pins[i];
    if (t.kind === "code") return aimCode(t.text, all);
    const w = word(i);
    if (!w) return null;
    // "line 3", "index 0": aim on both words.
    for (const [name, num] of [[w, word(i + 1)], [word(i - 1), w]]) {
      if (!/^\d+$/.test(num)) continue;
      if (/^line$/i.test(name)) return numbered(["code"], +num);
      if (/^index$/i.test(name)) return numbered(["row", "chain"], +num);
    }
    if (/^(output|screen)$/i.test(w)) return best(all.filter((a) => a.kind === "output"));
    if (/^of$/i.test(word(i - 1)) && word(i - 2) === "O") return null;
    if (/\d/.test(w)) return best(all.filter((a) => a.kind !== "code" && a.texts.some((x) => bare(x) === w.toLowerCase())));
    if (w.length < 3 || COMMON.has(w.toLowerCase())) return null;
    return best(all.filter((a) => a.kind !== "code" && a.kind !== "note" && a.texts.some((x) => bare(x) === w.toLowerCase())));
  });
}
