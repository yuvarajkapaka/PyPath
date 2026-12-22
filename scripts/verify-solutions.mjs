/**
 * Content checker. Run with: npm run verify
 *
 * For every lesson (and practice challenge) it uses real Python (Pyodide in Node) to check that:
 *   - the "See it work" example runs without errors
 *   - the "Predict the output" answer matches the real output
 *   - the audio guide's code runs, and its questions' answers match the real output
 *   - every exercise solution passes all of its hidden tests
 *   - every starter code does NOT pass (so the exercise isn't already solved)
 * It also runs every Playground example (each must run cleanly, unless it's marked as an error demo),
 * plus basic structure rules (3 exercises, 2 hints, 3 quiz questions, unique ids...).
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { loadPyodide } from "pyodide";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const url = (rel) => join(root, rel).replace(/\\/g, "/").replace(/^([A-Z]):/, "file:///$1:");
const { LESSONS } = await import(url("src/content/lessons.ts"));
const { CHALLENGES } = await import(url("src/content/challenges/index.ts"));
const { EXAMPLES } = await import(url("src/content/playgroundExamples.ts"));
const { LANDING_SCRIPTS } = await import(url("src/content/landingScripts.ts"));

const py = await loadPyodide();
let out = "";
py.registerJsModule("pypath_js", {
  emit: (kind, text, extra) => {
    if (kind === "input") out += text + extra + "\n";
    else if (kind === "out") out += text + (extra === true ? "" : "\n");
  },
});
py.FS.writeFile("mistakes.py", readFileSync(join(root, "src/python/mistakes.py"), "utf8"));
py.runPython(readFileSync(join(root, "src/python/harness.py"), "utf8"));
const pyRun = py.globals.get("pypath_run");

// Optional: `npm run verify -- --only recursion,big-o` checks just those lessons/challenges,
// and `--verbose` prints each step (handy for finding code that hangs).
const argv = process.argv.slice(2);
const onlyArg = argv.find((a, i) => argv[i - 1] === "--only");
const ONLY = onlyArg ? new Set(onlyArg.split(",")) : null;
const VERBOSE = argv.includes("--verbose");

function run(code, { stdin = "", tests = "", mode = "run", label = "" } = {}) {
  if (VERBOSE) process.stderr.write(`  · ${label}\n`);
  out = "";
  const result = JSON.parse(pyRun(code, stdin, tests, mode));
  return { ...result, output: out };
}

const normalize = (s) =>
  s
    .split("\n")
    .map((l) => l.trimEnd())
    .join("\n")
    .trim();

const problems = [];
let checks = 0;
const fail = (where, msg) => problems.push(`${where}: ${msg}`);
const seenIds = new Set();

function checkExercise(where, ex) {
  if (seenIds.has(ex.id)) fail(where, `duplicate exercise id "${ex.id}"`);
  seenIds.add(ex.id);
  if (!ex.hints || ex.hints.length !== 2) fail(where, "needs exactly 2 hints");
  if (!/assert/.test(ex.tests)) fail(where, "tests have no assert");

  const sol = run(ex.solution, { stdin: ex.stdin ?? "", tests: ex.tests, mode: "check", label: `${ex.id} solution` });
  checks++;
  if (sol.status !== "ok") {
    fail(where, `solution crashed: ${sol.error?.type}: ${sol.error?.message} (line ${sol.error?.line})`);
  } else if (!sol.tests || sol.tests.total === 0) {
    fail(where, "tests ran 0 asserts");
  } else if (sol.tests.failures.length || sol.tests.passed !== sol.tests.total) {
    fail(where, `solution fails: ${sol.tests.failures.map((f) => f.message).join(" | ")}`);
  }

  const st = run(ex.starter, { stdin: ex.stdin ?? "", tests: ex.tests, mode: "check", label: `${ex.id} starter` });
  checks++;
  const starterPasses = st.status === "ok" && st.tests && st.tests.failures.length === 0 && st.tests.passed === st.tests.total;
  if (starterPasses) fail(where, "the starter code already passes the tests");
  // `--hints` prints the "likely cause" each starter gets (src/python/mistakes.py), to review the wording.
  if (argv.includes("--hints"))
    for (const f of st.tests?.failures ?? []) if (f.hint) console.log(`  ${ex.id}: ${f.message}\n    -> ${f.hint}`);
}

const lessons = ONLY ? LESSONS.filter((l) => ONLY.has(l.id)) : LESSONS;
const challenges = () => (ONLY ? CHALLENGES.filter((c) => ONLY.has(c.id)) : CHALLENGES);

for (const lesson of lessons) {
  const L = `[${lesson.id}]`;
  if (lesson.exercises.length !== 3) fail(L, "needs 3 exercises");
  const diffs = lesson.exercises.map((e) => e.difficulty).join(",");
  if (diffs !== "easy,medium,tricky") fail(L, `difficulties should be easy,medium,tricky (got ${diffs})`);
  if (lesson.quiz.length !== 3) fail(L, "needs 3 quiz questions");
  if (lesson.keyPoints.length < 3 || lesson.keyPoints.length > 5) fail(L, "needs 3–5 key points");
  if (lesson.idea.text.length < 2 || lesson.idea.text.length > 4) fail(L, "idea needs 2–4 sentences/paragraphs");
  lesson.quiz.forEach((q, i) => {
    if (q.answer < 0 || q.answer >= q.options.length) fail(L, `quiz ${i + 1} answer index out of range`);
    if (new Set(q.options).size !== q.options.length) fail(L, `quiz ${i + 1} has duplicate options`);
  });

  // See it work
  const ex = run(lesson.example.code, { stdin: lesson.example.stdin ?? "", label: `${lesson.id} example` });
  checks++;
  if (ex.status !== "ok") fail(L, `example fails: ${ex.error?.type}: ${ex.error?.message} (line ${ex.error?.line})`);

  // Predict
  const pr = run(lesson.predict.code, { label: `${lesson.id} predict` });
  checks++;
  const real = normalize(pr.output);
  const expected = normalize(lesson.predict.options[lesson.predict.answer] ?? "");
  if (pr.status !== "ok") fail(L, `predict code fails: ${pr.error?.type}: ${pr.error?.message}`);
  else if (real !== expected) fail(L, `predict answer doesn't match real output.\n      real:     ${JSON.stringify(real)}\n      expected: ${JSON.stringify(expected)}`);
  const dupes = lesson.predict.options.filter((o, i) => i !== lesson.predict.answer && normalize(o) === real);
  if (dupes.length) fail(L, "a wrong predict option equals the real output");

  // Audio guide: code shown while it talks, and "what does this print?" questions
  (lesson.talk ?? []).forEach((p, i) => {
    if (typeof p === "string" || !p.code) return;
    const where = `${L} talk part ${i + 1}`;
    const r = run(p.code, { label: `${lesson.id} talk ${i + 1}` });
    checks++;
    if (r.status !== "ok") return fail(where, `code fails: ${r.error?.type}: ${r.error?.message} (line ${r.error?.line})`);
    if (p.ask && normalize(r.output) !== p.options[p.answer]) fail(where, `the answer is "${p.options[p.answer]}" but the code prints ${JSON.stringify(normalize(r.output))}`);
  });

  lesson.exercises.forEach((e, i) => checkExercise(`${L} exercise ${i + 1} (${e.id})`, e));
  process.stdout.write(".");
}

for (const ch of challenges()) {
  checkExercise(`[challenge ${ch.id}]`, ch);
  process.stdout.write(".");
}

const examples = ONLY ? EXAMPLES.filter((e) => ONLY.has(e.id)) : EXAMPLES;
for (const ex of examples) {
  const where = `[playground ${ex.id}]`;
  const r = run(ex.code, { stdin: ex.stdin ?? "", label: `playground ${ex.id}` });
  checks++;
  if (ex.error && r.status !== "error") fail(where, "is marked as an error demo but ran without an error");
  if (!ex.error && r.status !== "ok") fail(where, `fails: ${r.error?.type}: ${r.error?.message} (line ${r.error?.line})`);
  process.stdout.write(".");
}

if (!ONLY) {
  for (const s of LANDING_SCRIPTS) {
    const r = run(s.code, { label: `landing ${s.file}` });
    checks++;
    if (r.status !== "ok") fail(`[landing ${s.file}]`, `fails: ${r.error?.type}: ${r.error?.message}`);
    else if (normalize(r.output) !== normalize(s.output))
      fail(`[landing ${s.file}]`, `output doesn't match.\n      real:     ${JSON.stringify(normalize(r.output))}\n      shown:    ${JSON.stringify(s.output)}`);
  }
}

console.log(
  `\n\nChecked ${lessons.length} lessons, ${lessons.length * 3} exercises, ${challenges().length} challenges, ` +
    `${examples.length} playground examples (${checks} Python runs).`,
);
if (problems.length) {
  console.log(`\n${problems.length} problem(s):\n`);
  for (const p of problems) console.log("  ✗ " + p);
  process.exit(1);
} else {
  console.log("All good ✓  Every solution passes its tests, every starter fails them, and every predict answer is right.");
}
