// npm run verify:dsa [-- --samples] [-- --only s03-two-sum,s05-lower-bound] [-- --step 3] [-- --pyodide]
// Runs every DSA reference solution and approach against its tests with local Python 3, using the
// same judge as the browser (src/python/dsa_judge.py). Fails on any mismatch. Checks that:
//   - the reference (optimal) solution and every normal approach pass every test, big ones within the limit
//   - approaches marked mustTLE pass the small tests but are too slow for the big ones (complexity is enforced)
//   - the starter code does not pass
// --pyodide runs the same checks in Pyodide (the browser's Python) under Node instead, as a cross-check.
//   It skips the "too slow" checks (Pyodide in Node can't interrupt an endless test; local Python covers them).
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const argv = process.argv.slice(2);
const flag = (name) => {
  const i = argv.indexOf(name);
  return i >= 0 ? argv[i + 1] ?? "" : null;
};
const PYTHON = process.env.PYTHON ?? "python3";

const jobs = [];
if (argv.includes("--samples")) {
  const { JUDGE_SAMPLES } = await import("../src/data/dsa/judgeSamples.ts");
  for (const s of JUDGE_SAMPLES) {
    jobs.push({
      id: s.id,
      step: "judge samples",
      title: s.title,
      spec: s.spec,
      solutions: [
        { label: "good", code: s.good, expect: "pass" },
        { label: "wrong", code: s.bad, expect: "fail" },
        { label: "starter", code: s.starter, expect: "fail" },
        ...(s.slow ? [{ label: "slow", code: s.slow, expect: "tle" }] : []),
      ],
    });
  }
} else {
  const { loadAllContent } = await import("./lib/dsa-content.mjs");
  const only = flag("--only")?.split(",").filter(Boolean);
  const step = flag("--step");
  for (const { item, content } of await loadAllContent()) {
    if (only && !only.includes(item.id)) continue;
    if (step && String(item.step) !== step) continue;
    if (!content.judge) continue; // concepts
    const solutions = [{ label: "reference", code: content.judge.reference, expect: "pass" }];
    for (const a of content.approaches ?? []) {
      if (a.code.trim() === content.judge.reference.trim()) continue;
      solutions.push({ label: a.name, code: a.code, expect: a.mustTLE ? "tle" : "pass" });
    }
    solutions.push({ label: "starter", code: content.starter, expect: "fail" });
    jobs.push({ id: item.id, step: item.step, title: `${item.id}`, spec: content.judge, solutions });
  }
}

// The quick test's "What does this print?" answers are checked against real Python too.
const { QUICK_TEST } = await import("../src/data/dsa/quickTest.ts");
const outputs = QUICK_TEST.filter((q) => q.code).map((q, i) => ({ label: `quick test Q${i + 1}`, code: q.code, expected: q.options[q.answer] }));

if (!jobs.length && !outputs.length) {
  console.log("No DSA problems with content yet. (Try: npm run verify:dsa -- --samples)");
  process.exit(0);
}

if (argv.includes("--pyodide")) {
  const { loadPyodide } = await import("pyodide");
  const py = await loadPyodide();
  const read = (rel) => readFileSync(new URL(rel, import.meta.url), "utf8");
  py.FS.writeFile("dsa_helpers.py", read("../src/python/dsa_helpers.py"));
  py.FS.writeFile("dsa_judge.py", read("../src/python/dsa_judge.py"));
  py.FS.writeFile("mistakes.py", read("../src/python/mistakes.py"));
  py.FS.writeFile("verify_dsa.py", read("./verify_dsa.py"));
  const slim = jobs.map((j) => ({ ...j, solutions: j.solutions.filter((s) => s.expect !== "tle") }));
  py.FS.writeFile("jobs.json", JSON.stringify({ jobs: slim, outputs }));
  py.setStdout({ batched: (line) => console.log(line) });
  py.setStderr({ batched: (line) => console.error(line) });
  try {
    py.runPython(`import sys
sys.argv = ["verify_dsa.py", "jobs.json"]
import verify_dsa
verify_dsa.main()`);
    process.exit(0);
  } catch (e) {
    const exit = /SystemExit: (\d+)/.exec(String(e))?.[1];
    if (exit == null) console.error(String(e));
    process.exit(exit ? Number(exit) : 1);
  }
}

const dir = mkdtempSync(join(tmpdir(), "pypath-dsa-"));
const file = join(dir, "jobs.json");
writeFileSync(file, JSON.stringify({ jobs, outputs }));
const res = spawnSync(PYTHON, ["-X", "utf8", new URL("./verify_dsa.py", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"), file], {
  stdio: "inherit",
});
if (res.error) {
  console.error(`Couldn't start ${PYTHON}: ${res.error.message}. Set PYTHON=/path/to/python3.`);
  process.exit(1);
}
process.exit(res.status ?? 1);
