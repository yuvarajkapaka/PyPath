// Checks every "Picture it" lesson visual and every DSA concept visual (src/content/visual.ts):
// every lesson has one, 3–8 frames, captions, unique panel ids, and every index/pointer/edge in range.
// Usage: npm run check:visuals
import { LESSONS } from "../src/content/lessons.ts";
import { readdirSync } from "node:fs";
import { loadAllContent } from "./lib/dsa-content.mjs";

const problems = [];
const say = (where, msg) => problems.push(`${where}: ${msg}`);

const inRange = (where, what, list, n) => {
  for (const i of list ?? []) if (!(Number.isInteger(i) && i >= 0 && i < n)) say(where, `${what} index ${i} is out of range (0–${n - 1})`);
};

function checkPanel(where, p) {
  const at = `${where} panel "${p.id}"`;
  switch (p.kind) {
    case "vars": {
      const ids = new Set((p.objects ?? []).map((o) => o.id));
      const names = new Set();
      for (const it of p.items) {
        if (names.has(it.name)) say(at, `name "${it.name}" appears twice`);
        names.add(it.name);
        if (it.to !== undefined && !ids.has(it.to)) say(at, `"${it.name}" points at unknown object "${it.to}"`);
        if (it.to === undefined && it.value === undefined) say(at, `"${it.name}" needs a value or "to"`);
      }
      break;
    }
    case "row":
      if (!p.cells.length) say(at, "a row needs cells");
      if (p.keys && p.keys.length !== p.cells.length) say(at, "keys and cells differ in length");
      if (p.keys && new Set(p.keys).size !== p.keys.length) say(at, "keys must be unique");
      for (const k of ["hi", "ok", "bad", "dim"]) inRange(at, k, p[k], p.cells.length);
      for (const [n, i] of Object.entries(p.pointers ?? {})) if (!(i >= 0 && i <= p.cells.length)) say(at, `pointer ${n} = ${i} is out of range`);
      break;
    case "table":
      if (!p.rows.length) say(at, "a table needs rows");
      if (new Set(p.rows.map((r) => String(r.k))).size !== p.rows.length) say(at, "table keys must be unique");
      break;
    case "stack":
    case "output":
      break;
    case "code": {
      const n = p.code.replace(/\n$/, "").split("\n").length;
      if (p.line !== undefined && !(p.line >= 1 && p.line <= n)) say(at, `line ${p.line} is outside 1–${n}`);
      for (const m of p.marks ?? []) if (!(m >= 1 && m <= n)) say(at, `mark ${m} is outside 1–${n}`);
      break;
    }
    case "chain":
      for (const [n, i] of Object.entries(p.pointers ?? {})) if (!(i >= 0 && i <= p.nodes.length)) say(at, `pointer ${n} = ${i} is out of range`);
      if (p.cycleTo !== undefined) inRange(at, "cycleTo", [p.cycleTo], p.nodes.length);
      break;
    case "tree":
      if (p.nodes.length > 31) say(at, "trees are drawn up to 5 levels (31 slots)");
      if (p.nodes[0] === null || p.nodes[0] === undefined) say(at, "the root (index 0) is missing");
      p.nodes.forEach((v, i) => {
        if (i > 0 && v !== null && (p.nodes[(i - 1) >> 1] ?? null) === null) say(at, `node ${i} (${v}) has no parent`);
      });
      for (const k of ["hi", "ok", "bad", "dim"]) inRange(at, k, p[k], p.nodes.length);
      for (const i of Object.keys(p.labels ?? {})) if ((p.nodes[+i] ?? null) === null) say(at, `label on empty slot ${i}`);
      break;
    case "graph": {
      const ids = new Set(p.nodes.map((n) => n.id));
      if (ids.size !== p.nodes.length) say(at, "graph node ids must be unique");
      for (const n of p.nodes) if (!(n.x >= 0 && n.x <= 100 && n.y >= 0 && n.y <= 100)) say(at, `node ${n.id} is outside 0–100`);
      for (const e of p.edges) if (!ids.has(e.a) || !ids.has(e.b)) say(at, `edge ${e.a}–${e.b} uses an unknown node`);
      break;
    }
    case "grid": {
      const rows = p.cells.length;
      const cols = p.cells[0]?.length ?? 0;
      if (!rows || p.cells.some((r) => r.length !== cols)) say(at, "grid rows must all be the same length");
      for (const k of ["hi", "ok", "bad", "dim"]) for (const [r, c] of p[k] ?? []) if (!(r >= 0 && r < rows && c >= 0 && c < cols)) say(at, `${k} cell (${r}, ${c}) is outside the grid`);
      if (p.rowLabels && p.rowLabels.length !== rows) say(at, "rowLabels length must match the rows");
      if (p.colLabels && p.colLabels.length !== cols) say(at, "colLabels length must match the columns");
      break;
    }
    case "boxes":
      if (!p.boxes.length) say(at, "boxes needs at least one box");
      break;
    case "flow":
      if (p.steps.length < 1) say(at, "a flow needs steps");
      break;
    case "note":
      if (!p.text) say(at, "a note needs text");
      break;
    default:
      say(at, `unknown panel kind "${p.kind}"`);
  }
}

function checkScene(where, v) {
  if (v.kind !== "scene") return say(where, `kind should be "scene"`);
  if (!v.title) say(where, "needs a title");
  if (!(v.frames.length >= 3 && v.frames.length <= 8)) say(where, `has ${v.frames.length} frames; use 3–8`);
  v.frames.forEach((f, i) => {
    const at = `${where} frame ${i + 1}`;
    if (!f.caption || f.caption.length > 240) say(at, "needs a caption of at most 240 characters");
    if (!f.panels.length) say(at, "needs at least one panel");
    const ids = new Set();
    for (const p of f.panels) {
      if (ids.has(p.id)) say(at, `panel id "${p.id}" is used twice`);
      ids.add(p.id);
      checkPanel(at, p);
    }
  });
}

let lessons = 0;
for (const l of LESSONS) {
  if (!l.visual) say(l.id, "has no visual (add one to its level's visuals.ts)");
  else {
    checkScene(`lesson ${l.id}`, l.visual);
    lessons++;
  }
}

let scenes = 0;
let rows = 0;
for (const { item, content } of await loadAllContent()) {
  if (content?.kind !== "concept") continue;
  if (!content.visual) say(item.id, "concept has no visual");
  else if (content.visual.kind === "scene") {
    checkScene(`concept ${item.id}`, content.visual);
    scenes++;
  } else rows++;
}

// Step primers (src/data/dsa/primers/sNN.ts) are concepts too.
const primerDir = new URL("../src/data/dsa/primers/", import.meta.url);
for (const f of readdirSync(primerDir).filter((n) => /^s\d+\.ts$/.test(n))) {
  const content = (await import(new URL(f, primerDir).href)).default;
  if (!content.visual) say(`primer ${f}`, "has no visual");
  else if (content.visual.kind === "scene") {
    checkScene(`primer ${f}`, content.visual);
    scenes++;
  } else rows++;
}

if (problems.length) {
  console.error(problems.map((p) => "✗ " + p).join("\n"));
  console.error(`\n${problems.length} problem(s).`);
  process.exit(1);
}
console.log(`✓ ${lessons}/${LESSONS.length} lesson visuals and ${scenes} DSA scene visuals are valid (${rows} DSA concepts still use the one-row animation).`);
