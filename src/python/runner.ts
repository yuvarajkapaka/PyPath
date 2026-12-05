import type { JudgeEvent, OutputEvent, RunRequest, RunResult, WorkerIn, WorkerOut } from "./protocol";
import { RUN_TIMEOUT_MS } from "./config";

export type RunnerPhase = "idle" | "loading" | "ready" | "running" | "error";

export interface RunnerStatus {
  phase: RunnerPhase;
  /** 0..1 while loading. */
  progress: number;
  label: string;
  error?: string;
  /** True when Python is restarting after Stop/timeout (shorter, quieter loader). */
  restarting?: boolean;
}

interface ActiveRun {
  id: number;
  req: RunRequest;
  onOutput?: (events: OutputEvent[]) => void;
  onJudge?: (event: JudgeEvent) => void;
  resolve: (r: RunResult) => void;
  timer?: ReturnType<typeof setTimeout>;
  /** DSA judge: stops one test that runs far past its time limit. */
  watchdog?: ReturnType<typeof setTimeout>;
  started: boolean;
}

/**
 * Owns the single Pyodide worker. One run at a time.
 * On Stop or timeout the worker is terminated and a fresh one is started.
 */
class PythonRunner {
  private worker: Worker | null = null;
  private ready = false;
  private readyWaiters: Array<() => void> = [];
  private status: RunnerStatus = { phase: "idle", progress: 0, label: "" };
  private listeners = new Set<() => void>();
  private active: ActiveRun | null = null;
  private seq = 0;

  // ---- status store (used with useSyncExternalStore) ----
  getStatus = () => this.status;
  subscribe = (fn: () => void) => {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  };
  private setStatus(patch: Partial<RunnerStatus>) {
    this.status = { ...this.status, ...patch };
    this.listeners.forEach((l) => l());
  }

  get busy() {
    return this.active !== null;
  }

  /** Start loading Python in the background (safe to call many times). */
  preload() {
    if (!this.worker) this.spawn(false);
  }

  retry() {
    this.worker?.terminate();
    this.worker = null;
    this.spawn(false);
  }

  private spawn(restarting: boolean) {
    this.ready = false;
    const w = new Worker(new URL("./pyodide.worker.ts", import.meta.url), {
      type: "module",
      name: "pypath-python",
    });
    this.worker = w;
    this.setStatus({
      phase: "loading",
      progress: restarting ? 0.6 : 0,
      label: restarting ? "Restarting Python" : "Getting Python ready",
      error: undefined,
      restarting,
    });
    w.onmessage = (e: MessageEvent<WorkerOut>) => this.onMessage(w, e.data);
    w.onerror = (e) => {
      e.preventDefault();
      if (w !== this.worker) return;
      this.crash(e.message || "The Python worker stopped unexpectedly.");
    };
    w.postMessage({ type: "init" } satisfies WorkerIn);
  }

  private onMessage(w: Worker, msg: WorkerOut) {
    if (w !== this.worker) return; // message from a terminated worker
    switch (msg.type) {
      case "progress":
        if (!this.status.restarting || msg.progress > this.status.progress) {
          this.setStatus({ progress: msg.progress, label: msg.label });
        }
        break;
      case "ready":
        this.ready = true;
        this.setStatus({
          phase: this.active?.started ? "running" : "ready",
          progress: 1,
          label: "Ready",
          restarting: false,
        });
        this.readyWaiters.splice(0).forEach((f) => f());
        break;
      case "init-error":
        this.setStatus({
          phase: "error",
          label: "Python couldn't load",
          error: msg.message,
        });
        if (this.active)
          this.finish({
            status: "crashed",
            error: {
              type: "LoadError",
              message: msg.message,
              traceback: msg.message,
            },
          });
        break;
      case "output":
        if (this.active && this.active.id === msg.id) this.active.onOutput?.(msg.events);
        break;
      case "judge":
        if (this.active && this.active.id === msg.id) {
          const run = this.active;
          const ev = msg.event;
          clearTimeout(run.watchdog);
          if (ev.t === "start" || ev.t === "load") {
            // Python marks a slow test itself when it finishes; this only stops one that would never finish.
            run.watchdog = setTimeout(() => this.abort("timeout"), ev.limitMs + Math.max(1500, ev.limitMs * 0.75));
          }
          run.onJudge?.(ev);
        }
        break;
      case "result":
        if (this.active && this.active.id === msg.id) {
          this.finish(msg.result);
          if (msg.result.status === "crashed") this.restart();
        }
        break;
    }
  }

  private whenReady(): Promise<void> {
    if (this.ready) return Promise.resolve();
    this.preload();
    return new Promise((r) => this.readyWaiters.push(r));
  }

  /** Run code. Output events stream to onOutput; the promise resolves when the run ends. */
  run(req: RunRequest, onOutput?: (events: OutputEvent[]) => void, onJudge?: (event: JudgeEvent) => void): Promise<RunResult> {
    if (this.active) this.stop();
    return new Promise<RunResult>((resolve) => {
      const run: ActiveRun = {
        id: ++this.seq,
        req,
        onOutput,
        onJudge,
        resolve,
        started: false,
      };
      this.active = run;
      void this.whenReady().then(() => {
        if (this.active !== run || !this.worker) return; // cancelled while loading
        run.started = true;
        this.setStatus({ phase: "running" });
        run.timer = setTimeout(() => this.abort("timeout"), req.timeoutMs ?? RUN_TIMEOUT_MS);
        this.worker.postMessage({
          type: "run",
          id: run.id,
          code: req.code,
          stdin: req.stdin ?? "",
          tests: req.tests ?? "",
          mode: req.mode ?? "run",
        } satisfies WorkerIn);
      });
    });
  }

  stop() {
    this.abort("stopped");
  }

  private abort(reason: "stopped" | "timeout") {
    const run = this.active;
    if (!run) return;
    if (!run.started) {
      // Still waiting for Python to load: just cancel the request.
      this.finish({ status: "stopped" });
      return;
    }
    this.finish({ status: reason });
    this.restart();
  }

  private restart() {
    this.worker?.terminate();
    this.worker = null;
    this.spawn(true);
  }

  private crash(message: string) {
    if (this.active)
      this.finish({
        status: "crashed",
        error: { type: "InternalError", message, traceback: message },
      });
    this.restart();
  }

  private finish(result: RunResult) {
    const run = this.active;
    if (!run) return;
    clearTimeout(run.timer);
    clearTimeout(run.watchdog);
    this.active = null;
    if (this.ready) this.setStatus({ phase: "ready" });
    run.resolve(result);
  }
}

export const python = new PythonRunner();
