// Checks every audio guide (src/content/levelN/talks.ts): every lesson has one, its shape is right,
// and nothing unreadable is left in the text the voice gets.
// Usage: npm run check:talks                     check everything
//        npm run check:talks -- --say lists      print how one talk sounds (a lesson or DSA problem id)
//        npm run check:talks -- --aim lists      print what the buddies say and where Mithu points
//                                                (a lesson, concept or primer id; "all" lessons; "dsa" for every DSA scene)
import { LESSONS } from "../src/content/lessons.ts";
import { isAsk } from "../src/content/talk.ts";
import { estimateMs, toSentences, tokenize } from "../src/lib/speech/speakable.ts";
import { aimWords, anchors, restAim } from "../src/components/visual/aim.ts";
import { withChat } from "../src/content/chat.ts";
import { approachTalk, problemTalk } from "../src/data/dsa/problem-talk.ts";
import { loadAllContent, loadDsaChats, loadPrimers } from "./lib/dsa-content.mjs";

const problems = [];
const say = (where, msg) => problems.push(`${where}: ${msg}`);

const argv = process.argv.slice(2);
const only = argv.find((_, i) => argv[i - 1] === "--say");
const aimAt = argv.find((_, i) => argv[i - 1] === "--aim");

/** Characters a voice would spell out or trip over. */
const UNREADABLE = /[`*_{}[\]()<>=|\\@^~→×÷≤≥−∞…²³ⁿ⇄√≠≈αε]/;

function checkSpoken(where, text) {
  const sentences = toSentences(text);
  if (!sentences.length) return say(where, "has nothing to say");
  const tokens = tokenize(text).length;
  if (sentences[0].from !== 0 || sentences.at(-1).to !== tokens) say(where, "some words belong to no sentence");
  sentences.forEach((s, i) => {
    if (i && s.from !== sentences[i - 1].to) say(where, "sentences overlap or leave a gap");
    const bad = UNREADABLE.exec(s.spoken);
    if (bad) say(where, `the voice would get "${bad[0]}" in: ${s.spoken}`);
    if (/ ,|,,|,\.|\s{2}|\.\.|\bis is\b/.test(s.spoken)) say(where, `stray punctuation in: ${s.spoken}`);
    if (s.marks.some((m, k) => m.at > s.spoken.length || (k && m.at < s.marks[k - 1].at))) say(where, "word positions are out of order");
  });
}

// The buddies' lines in each "Picture it" step (src/content/levelN/chats.ts, src/data/dsa/chats/sNN.ts).
let lines = 0;
let asks = 0;
/** Bindu's questions to the learner ("B?: " lines) in each scene. */
const asksIn = new Map();
function checkAsk(where, c, after) {
  asks++;
  const scene = where.replace(/ step \d+.*$/, "");
  asksIn.set(scene, (asksIn.get(scene) ?? 0) + 1);
  if (asksIn.get(scene) === 3) say(scene, "has more than two questions for the learner (B?: lines); two at most");
  if (c.by !== "bindu") say(where, "only Bindu asks the learner");
  const { options, answer } = c.ask;
  if (options.length < 2 || options.length > 3) say(where, 'a "B?: " line needs 2 or 3 choices in [square brackets] at the end, the right one first');
  if (new Set(options).size !== options.length) say(where, "has the same choice twice");
  if (!(answer >= 0)) say(where, "has no right choice");
  for (const o of options) if (!o || o.length > 30 || /[`@{}[\]]/.test(o)) say(where, `choice "${o}" must be 1–30 characters of plain words`);
  if (!/\?$/.test(c.text.trim())) say(where, "a question for the learner should end with a question mark");
  if (after?.by !== "mithu") say(where, "must be followed by Mithu's line, which gives the answer");
}
function checkChat(where, f, print) {
  if (!f.chat?.length) return say(where, "is missing (add one to its level's chats.ts, or to src/data/dsa/chats/ for DSA)");
  if (f.chat.length > 4) say(where, `has ${f.chat.length} lines; use 1–4`);
  if (!f.chat.some((c) => c.by === "mithu")) say(where, "needs a line from Mithu");
  if (!restAim(f.panels)) say(where, "has nothing to point at");
  let aimed = 0;
  f.chat.forEach((c, k) => {
    lines++;
    if (c.ask) checkAsk(`${where} line ${k + 1}`, c, f.chat[k + 1]);
    if (!c.text || c.text.length > 220) say(`${where} line ${k + 1}`, `needs 1–220 characters (has ${c.text.length})`);
    else checkSpoken(`${where} line ${k + 1}`, c.text);
    const at = aimWords(c.text, f.panels, c.pins);
    for (const p of Object.values(c.pins ?? {})) if (!anchors(f.panels).some((a) => a.at === p)) say(`${where} line ${k + 1}`, `pins "${p}", which is not in the picture`);
    const tokens = tokenize(c.text);
    aimed += at.filter(Boolean).length;
    // Code that points nowhere is usually a typo, unless it isn't in the picture on purpose.
    if (print) console.log(`${k ? "  " : `${where}\n  `}${c.by === "bindu" ? (c.ask ? "B?" : "B") : "M"}: ${tokens.map((t, i) => t.text.trimEnd() + (at[i] ? `→[${at[i]}]` : t.kind === "code" ? "→[?]" : "")).join(" ")}${c.ask ? `  {${c.ask.options.map((o, n) => (n === c.ask.answer ? `✓${o}` : o)).join(" | ")}}` : ""}`);
  });
  if (!aimed && print) console.log(`  (points only at ${restAim(f.panels)})`);
}

const parts = (talk) => talk.map((p) => (typeof p === "string" ? { say: p } : p));
let minutes = 0;

for (const l of LESSONS) {
  const at = `talk ${l.id}`;
  if (!l.talk) {
    say(at, "is missing (add one to its level's talks.ts)");
    continue;
  }
  if (l.talk.length < 5 || l.talk.length > 9) say(at, `has ${l.talk.length} parts; use 5–9`);
  if (l.talk.filter(isAsk).length < 2) say(at, "needs at least two questions");
  if (isAsk(l.talk[0]) || isAsk(l.talk.at(-1))) say(at, "should start and end with a spoken part, not a question");
  parts(l.talk).forEach((p, i) => {
    const where = `${at} part ${i + 1}`;
    const texts = p.ask ? [p.ask, p.right, p.wrong] : [p.say];
    for (const t of texts) {
      if (!t || t.length > 260) say(where, `needs 1–260 characters (has ${t?.length ?? 0})`);
      else checkSpoken(where, t);
    }
    if (p.code && p.code.split("\n").length > 13) say(where, "code is too long to follow by ear (13 lines at most)");
    if (p.ask) {
      if (p.options.length < 2 || p.options.length > 3) say(where, "use 2 or 3 options");
      if (new Set(p.options).size !== p.options.length) say(where, "has the same option twice");
      if (!(p.answer >= 0 && p.answer < p.options.length)) say(where, "answer is out of range");
    }
    minutes += estimateMs(p.ask ?? p.say) / 60000;
    if (only === l.id) console.log(texts.map((t) => toSentences(t).map((s) => s.spoken).join(" ‖ ")).join("\n   ↳ "));
  });
  l.visual?.frames.forEach((f, i) => checkSpoken(`caption ${l.id} step ${i + 1}`, f.caption));
  l.visual?.frames.forEach((f, i) => checkChat(`chat ${l.id} step ${i + 1}`, f, aimAt === l.id || aimAt === "all"));
}

// DSA concepts and step primers: the talk is read straight from their page text, the scene has buddies.
let concepts = 0;
const chats = new Map();
for (const { id, chat, step } of await loadDsaChats()) {
  if (chats.has(id)) say(`chat ${id}`, "is written twice");
  if (!id.includes(step)) say(`chat ${id}`, `belongs in its own step's file, not ${step}.ts`);
  chats.set(id, chat);
}
const pages = [...(await loadAllContent()).map((c) => [c.item.id, c.content]), ...(await loadPrimers()).map((p) => [p.content.id, p.content])];
let heard = 0;
for (const [id, content] of pages) {
  if (content && content.kind !== "concept") {
    // Problem pages: the problem and each approach are read from the page (src/data/dsa/problem-talk.ts).
    heard++;
    for (const [name, talk] of [["problem", problemTalk(content)], ...content.approaches.map((a) => [a.name, approachTalk(a)])])
      parts(talk).forEach((p, i) => {
        checkSpoken(`${id} ${name} part ${i + 1}`, p.say);
        if (only === id) console.log(`${name}: ${toSentences(p.say).map((s) => s.spoken).join(" ‖ ")}`);
      });
    continue;
  }
  if (!content) continue;
  concepts++;
  [...content.story.text, ...content.idea].forEach((t, i) => checkSpoken(`concept ${id} paragraph ${i + 1}`, t));
  if (content.visual?.kind !== "scene") continue;
  const chat = chats.get(id);
  chats.delete(id);
  if (chat && chat.length !== content.visual.frames.length) say(`chat ${id}`, `has ${chat.length} steps, but the scene has ${content.visual.frames.length}`);
  withChat(content.visual, chat).frames.forEach((f, i) => {
    checkSpoken(`concept ${id} step ${i + 1}`, f.caption);
    checkChat(`chat ${id} step ${i + 1}`, f, aimAt === id || aimAt === "dsa");
  });
}
for (const id of chats.keys()) say(`chat ${id}`, "belongs to no DSA concept or primer");

if (problems.length) {
  console.error(problems.map((p) => "✗ " + p).join("\n"));
  console.error(`\n${problems.length} problem(s).`);
  process.exit(1);
}
console.log(`✓ ${LESSONS.length} audio guides (about ${Math.round(minutes)} minutes in all), ${lines} buddy lines (${asks} of them questions for the learner), ${concepts} DSA concepts and ${heard} DSA problems read cleanly.`);
