// npm run check:roadmap
// Checks that the DSA data files (src/data/dsa/step-*.ts) match the exact A2Z roadmap in
// scripts/a2z-appendix.md: same steps, topics, titles, kinds and order, and the same count per step.
// Also checks that every id is unique and every field has an allowed value.
import { parseAppendix } from "./lib/appendix.mjs";

const { DSA_STEPS, DSA_ITEMS } = await import("../src/data/dsa/index.ts");

const expected = parseAppendix();
const problems = [];
const say = (msg) => problems.push(msg);

const KINDS = new Set(["concept", "problem"]);
const DIFFS = new Set([null, "Easy", "Medium", "Hard"]);
const TIERS = new Set([null, "Basic", "Core", "Pro"]);
const STATUS = new Set(["ready", "coming-soon"]);

if (DSA_STEPS.length !== expected.length) say(`Step count: data has ${DSA_STEPS.length}, appendix has ${expected.length}`);

const rows = [];
for (let i = 0; i < Math.max(DSA_STEPS.length, expected.length); i++) {
  const got = DSA_STEPS[i];
  const want = expected[i];
  if (!got || !want) {
    say(`Step ${i + 1}: ${got ? "extra in data" : "missing from data"}`);
    continue;
  }
  const where = `Step ${want.n}`;
  if (got.n !== want.n) say(`${where}: numbered ${got.n} in data`);
  if (got.title !== want.title) say(`${where}: title "${got.title}" should be "${want.title}"`);

  const gotTopics = got.topics.map((t) => t.title);
  const wantTopics = want.topics.map((t) => t.title);
  if (gotTopics.join("|") !== wantTopics.join("|")) say(`${where}: topics differ\n    data:     ${gotTopics.join(" · ")}\n    appendix: ${wantTopics.join(" · ")}`);

  const gotItems = got.topics.flatMap((t) => t.items.map((it) => ({ topic: t.title, title: it.title, kind: it.kind })));
  const wantItems = want.topics.flatMap((t) => t.items.map((it) => ({ topic: t.title, ...it })));
  for (let j = 0; j < Math.max(gotItems.length, wantItems.length); j++) {
    const g = gotItems[j];
    const w = wantItems[j];
    if (!g) say(`${where} #${j + 1}: missing "${w.title}" (${w.topic})`);
    else if (!w) say(`${where} #${j + 1}: extra "${g.title}" (${g.topic})`);
    else {
      if (g.title !== w.title) say(`${where} #${j + 1}: "${g.title}" should be "${w.title}"`);
      if (g.topic !== w.topic) say(`${where} #${j + 1} "${w.title}": topic "${g.topic}" should be "${w.topic}"`);
      if (g.kind !== w.kind) say(`${where} #${j + 1} "${w.title}": kind "${g.kind}" should be "${w.kind}"`);
    }
  }
  const c = (list, k) => list.filter((x) => x.kind === k).length;
  rows.push({
    step: `${want.n}. ${want.title}`,
    items: `${gotItems.length}/${wantItems.length}`,
    concepts: c(gotItems, "concept"),
    problems: c(gotItems, "problem"),
    ok: gotItems.length === wantItems.length ? "✓" : "✗",
  });
}

const seen = new Set();
for (const it of DSA_ITEMS) {
  if (seen.has(it.id)) say(`Duplicate id: ${it.id}`);
  seen.add(it.id);
  if (!/^s\d\d-[a-z0-9-]+$/.test(it.id)) say(`Bad id format: ${it.id}`);
  if (!KINDS.has(it.kind)) say(`${it.id}: bad kind ${it.kind}`);
  if (!DIFFS.has(it.difficulty)) say(`${it.id}: bad difficulty ${it.difficulty}`);
  if (!TIERS.has(it.tier)) say(`${it.id}: bad tier ${it.tier}`);
  if (!STATUS.has(it.status)) say(`${it.id}: bad status ${it.status}`);
  for (const [k, url] of Object.entries(it.links ?? {})) if (!/^https:\/\//.test(url)) say(`${it.id}: bad ${k} link ${url}`);
}

// ------------------------------------------------------------------ content files
// "ready" in the roadmap ⇔ a content file exists; each file has the right shape for its kind.
const { loadAllContent } = await import("./lib/dsa-content.mjs");
const withContent = new Set();
for (const { item, content, file } of await loadAllContent()) {
  const where = `content/${file.dir}/${file.id}.ts`;
  withContent.add(file.id);
  if (!item) {
    say(`${where}: no roadmap item has the id ${file.id}`);
    continue;
  }
  if (file.dir !== `s${String(item.step).padStart(2, "0")}`) say(`${where}: belongs in folder s${String(item.step).padStart(2, "0")}`);
  if (!content || content.id !== item.id) say(`${where}: its id is ${content?.id}, not ${item.id}`);
  if (item.status !== "ready") say(`${item.id}: has a content file, so its status should be "ready"`);
  if (item.optional || item.redirect) say(`${item.id}: optional and redirect items don't get content`);
  const isConcept = content?.kind === "concept";
  if (isConcept !== (item.kind === "concept")) say(`${where}: the roadmap says ${item.kind}, the file is a ${isConcept ? "concept" : "problem"}`);
  if (isConcept) {
    if (!content.story?.text?.length) say(`${where}: a concept opens with a real-world story`);
    if (!(content.keyPoints?.length >= 3 && content.keyPoints.length <= 5)) say(`${where}: 3–5 key points`);
    if (content.quiz?.length !== 3) say(`${where}: exactly 3 quiz questions`);
    for (const [i, q] of (content.quiz ?? []).entries()) if (!(q.answer >= 0 && q.answer < q.options.length)) say(`${where}: quiz ${i + 1} has a bad answer index`);
    if (!content.template?.code) say(`${where}: a pattern template is needed`);
    if (!content.mistakes?.length) say(`${where}: list at least one common mistake`);
  } else if (content) {
    const j = content.judge;
    if (!content.story) say(`${where}: a problem opens with a one-line story`);
    if (!(content.examples?.length >= 2 && content.examples.length <= 3)) say(`${where}: 2–3 examples`);
    if (content.hints?.length !== 3) say(`${where}: exactly 3 hints (nudge, approach, pseudocode)`);
    if (!content.approaches?.length) say(`${where}: at least one approach`);
    if (!j?.reference) say(`${where}: the judge needs a reference solution`);
    const n = j?.tests?.length ?? 0;
    if (n < 8 || n > 15) say(`${where}: ${n} tests (8–15 needed)`);
    if (!j?.tests?.some((t) => t.visible)) say(`${where}: at least one visible test`);
    for (const [i, t] of (j?.tests ?? []).entries()) {
      if (!t.note) say(`${where}: test ${i + 1} needs a note (shown for hidden tests)`);
      if (!t.args && !t.gen && t.args !== "") say(`${where}: test ${i + 1} needs args or gen`);
    }
    if (j?.mode !== "stdout" && j?.mode !== "ops" && !j?.fn) say(`${where}: the judge needs fn`);
    if (j?.mode === "ops" && !j?.cls) say(`${where}: an "ops" judge needs cls`);
  }
}
for (const it of DSA_ITEMS) if (it.status === "ready" && !withContent.has(it.id)) say(`${it.id}: status is "ready" but there's no content file`);

// Step primers (src/data/dsa/primers/sNN.ts): a full concept lesson whose guide lists every counted problem of its step once.
const { readdirSync } = await import("node:fs");
for (const f of readdirSync(new URL("../src/data/dsa/primers/", import.meta.url)).filter((f) => /^s\d\d\.ts$/.test(f))) {
  const n = Number(f.slice(1, 3));
  const { default: c } = await import(`../src/data/dsa/primers/${f}`);
  const where = `primers/${f}`;
  if (c.id !== `primer-s${f.slice(1, 3)}`) say(`${where}: id should be primer-s${f.slice(1, 3)}`);
  if (!c.story?.text?.length || !c.template?.code || c.quiz?.length !== 3 || !(c.keyPoints?.length >= 3 && c.keyPoints.length <= 5)) say(`${where}: needs a story, 3–5 key points, a template and 3 quiz questions`);
  const listed = (c.guide?.groups ?? []).flatMap((g) => g.problems.map((p) => p.id));
  const want = DSA_ITEMS.filter((it) => it.step === n && it.kind === "problem" && !it.optional && !it.redirect).map((it) => it.id);
  for (const id of want) if (!listed.includes(id)) say(`${where}: the guide is missing ${id}`);
  for (const id of listed) if (!want.includes(id)) say(`${where}: the guide lists ${id}, which isn't a problem of step ${n}`);
  if (new Set(listed).size !== listed.length) say(`${where}: the guide lists a problem twice`);
}

console.table(rows);
const totals = {
  items: DSA_ITEMS.length,
  problems: DSA_ITEMS.filter((i) => i.kind === "problem").length,
  concepts: DSA_ITEMS.filter((i) => i.kind === "concept").length,
  ready: DSA_ITEMS.filter((i) => i.status === "ready").length,
  noDifficulty: DSA_ITEMS.filter((i) => i.kind === "problem" && !i.difficulty).length,
  noLinks: DSA_ITEMS.filter((i) => i.kind === "problem" && !Object.keys(i.links).length).length,
};
console.log(
  `Total: ${totals.items} items (${totals.problems} problems, ${totals.concepts} concepts), ${totals.ready} with content ready.` +
    `\nProblems with no difficulty in the source data: ${totals.noDifficulty}. Problems with no links: ${totals.noLinks}.`,
);

if (problems.length) {
  console.error(`\n✗ ${problems.length} difference(s) from scripts/a2z-appendix.md:\n  ` + problems.join("\n  "));
  process.exit(1);
}
console.log("\n✓ The roadmap matches the A2Z appendix exactly.");
