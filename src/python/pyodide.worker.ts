/// <reference lib="webworker" />
/**
 * Runs Pyodide off the main thread so the page never freezes.
 * The main thread terminates and replaces this worker on Stop or timeout.
 */
import type { PyodideInterface } from "pyodide";
import HARNESS from "./harness.py?raw";
import DSA_HELPERS from "./dsa_helpers.py?raw";
import DSA_JUDGE from "./dsa_judge.py?raw";
import DSA_VIZ from "./dsa_viz.py?raw";
import MISTAKES from "./mistakes.py?raw";
import { MAX_OUTPUT_LINES, PYODIDE_FILES, PYODIDE_INDEX_URL } from "./config";
import type { JudgeEvent, OutputEvent, RunResult, WorkerIn, WorkerOut } from "./protocol";

const ctx = globalThis as unknown as DedicatedWorkerGlobalScope;
const post = (m: WorkerOut) => ctx.postMessage(m);

let pyRun: ((code: string, stdin: string, tests: string, mode: string) => string) | null = null;
let initPromise: Promise<void> | null = null;

// ---------------------------------------------------------------- output ---
let runId = 0;
let lines = 0;
let truncated = false;

function send(ev: OutputEvent) {
  post({ type: "output", id: runId, events: [ev] });
}

/** Called from Python for every finished line (or open partial line). */
function emit(kind: string, text: string, extra: unknown) {
  if (kind === "judge") {
    post({ type: "judge", id: runId, event: JSON.parse(text) as JudgeEvent });
    return;
  }
  if (lines >= MAX_OUTPUT_LINES) {
    if (!truncated) {
      truncated = true;
      send({
        kind: "info",
        text: `Output stopped after ${MAX_OUTPUT_LINES} lines. Your code may still be running.`,
      });
    }
    return;
  }
  lines++;
  if (kind === "input") send({ kind: "input", prompt: text, value: String(extra ?? "") });
  else send({ kind: kind === "err" ? "err" : "out", text, open: extra === true });
}

// ------------------------------------------------------------------ init ---
async function prefetch(onProgress: (p: number) => void) {
  // Download the big files ourselves so we can show real progress.
  // They land in the HTTP cache, so Pyodide's own requests are instant.
  const total = PYODIDE_FILES.reduce((s, f) => s + f.bytes, 0);
  let received = 0;
  await Promise.all(
    PYODIDE_FILES.map(async (f) => {
      const res = await fetch(PYODIDE_INDEX_URL + f.name);
      if (!res.ok || !res.body) throw new Error(`Could not download ${f.name} (${res.status})`);
      const reader = res.body.getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        received += value.byteLength;
        onProgress(Math.min(received / total, 1));
      }
    }),
  );
}

async function init() {
  post({ type: "progress", progress: 0.02, label: "Downloading Python" });
  try {
    await prefetch((p) =>
      post({
        type: "progress",
        progress: 0.02 + p * 0.73,
        label: "Downloading Python",
      }),
    );
  } catch {
    // Not fatal: loadPyodide below will fetch (and report a real error if offline).
  }
  post({ type: "progress", progress: 0.78, label: "Starting Python" });
  const mod = (await import(/* @vite-ignore */ `${PYODIDE_INDEX_URL}pyodide.mjs`)) as {
    loadPyodide: (opts: { indexURL: string }) => Promise<PyodideInterface>;
  };
  const py = await mod.loadPyodide({ indexURL: PYODIDE_INDEX_URL });
  post({ type: "progress", progress: 0.9, label: "Warming up" });
  py.registerJsModule("pypath_js", { emit });
  // DSA judge modules, importable as `dsa_helpers` and `dsa_judge` (the working directory is on sys.path).
  py.FS.writeFile("dsa_helpers.py", DSA_HELPERS);
  py.FS.writeFile("dsa_judge.py", DSA_JUDGE);
  py.FS.writeFile("dsa_viz.py", DSA_VIZ);
  py.FS.writeFile("mistakes.py", MISTAKES);
  py.runPython(HARNESS);
  // Import common modules now so the first real run is quick.
  py.runPython("import math, random, datetime, collections, re, itertools, functools, dataclasses, typing, string, statistics, json, os");
  const fn = py.globals.get("pypath_run");
  pyRun = (code, stdin, tests, mode) => fn(code, stdin, tests, mode) as string;
  post({ type: "progress", progress: 1, label: "Ready" });
  post({ type: "ready" });
}

// ------------------------------------------------------------------- run ---
function run(msg: Extract<WorkerIn, { type: "run" }>) {
  runId = msg.id;
  lines = 0;
  truncated = false;
  let result: RunResult;
  try {
    if (!pyRun) throw new Error("Python is not ready yet.");
    result = JSON.parse(pyRun(msg.code, msg.stdin ?? "", msg.tests ?? "", msg.mode ?? "run")) as RunResult;
  } catch (err) {
    const text = err instanceof Error ? err.message : String(err);
    result = {
      status: "crashed",
      error: {
        type: "InternalError",
        message: text.split("\n").slice(-2).join(" "),
        traceback: text,
      },
    };
  }
  post({ type: "result", id: msg.id, result });
}

ctx.onmessage = (e: MessageEvent<WorkerIn>) => {
  const msg = e.data;
  if (msg.type === "init") {
    initPromise ??= init().catch((err: unknown) => {
      initPromise = null;
      post({
        type: "init-error",
        message: err instanceof Error ? err.message : String(err),
      });
    });
  } else if (msg.type === "run") {
    void (initPromise ?? Promise.resolve()).then(() => run(msg));
  }
};
