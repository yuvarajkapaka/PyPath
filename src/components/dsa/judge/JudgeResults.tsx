import { useEffect, useState } from "react";
import { AnimatePresence, motion, useAnimate, useReducedMotion } from "motion/react";
import type { JudgeRow } from "@/python/protocol";
import { toFriendly } from "@/python/friendlyErrors";
import { Icon, type IconName } from "@/components/ui/Icon";
import { DrawCheck } from "@/components/ui/DrawCheck";
import { Spinner } from "@/components/ui/Spinner";
import { shake } from "@/lib/motion";
import { cn } from "@/lib/cn";
import { MistakeHint } from "@/components/editor/MistakeHint";
import { tleMessage, type JudgeState } from "./useJudge";

const STATUS: Record<JudgeRow["status"], { icon: IconName; cls: string; word: string }> = {
  pass: { icon: "check", cls: "bg-success text-[#08130d]", word: "passed" },
  fail: { icon: "x", cls: "bg-danger text-white", word: "failed" },
  error: { icon: "bug", cls: "bg-danger text-white", word: "crashed" },
  tle: { icon: "clock", cls: "bg-accent text-[#1a1400]", word: "too slow" },
  skipped: { icon: "minus", cls: "bg-surface-2 text-muted", word: "not run" },
  broken: { icon: "info", cls: "bg-surface-2 text-muted", word: "skipped" },
};

/** Reveal rows one after another, even when they all arrive at once. */
function usePacedCount(target: number, reduce: boolean | null) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (reduce || target < shown) {
      setShown(target);
      return;
    }
    if (shown >= target) return;
    const t = setTimeout(() => setShown((n) => n + 1), 85);
    return () => clearTimeout(t);
  }, [target, shown, reduce]);
  return Math.min(shown, target);
}

export function JudgeResults({ state, printed }: { state: JudgeState; printed?: string }) {
  const reduce = useReducedMotion();
  const [scope, animate] = useAnimate();
  const shown = usePacedCount(state.rows.length, reduce);
  const rows = state.rows.slice(0, shown);
  const settled = state.done && shown >= state.rows.length;
  const counted = state.rows.filter((r) => r.status !== "broken");
  const passed = counted.filter((r) => r.status === "pass").length;
  const total = Math.max(state.total, counted.length);
  const allPass = settled && total > 0 && passed === total;
  const tleRow = state.rows.find((r) => r.status === "tle");
  const res = state.result;
  const moduleError = state.done && res?.status === "error" && res.error ? toFriendly(res.error) : null;
  const missing = res?.judge?.missing;
  const failure = state.done ? state.failure : undefined;
  // One "likely cause" for the whole run (the first failed test's); rows repeat it only when theirs differs.
  const topHint = settled ? state.rows.find((r) => r.hint && (r.status === "fail" || r.status === "tle"))?.hint : undefined;

  useEffect(() => {
    if (settled && !allPass && !reduce && scope.current && state.rows.length)
      void animate(scope.current, { x: shake.x }, { duration: 0.38, ease: "easeOut" });
  }, [settled, allPass, reduce, animate, scope, state.rows.length]);

  return (
    <section aria-label="Test results" className="glass overflow-hidden rounded-[var(--radius-card)]">
      <div ref={scope} className="border-b border-line px-4 py-3.5 sm:px-5">
        <div className="flex items-center gap-3">
          {allPass ? (
            <DrawCheck size={30} className="shrink-0 text-success" />
          ) : !state.done || !settled ? (
            <Spinner size={22} className="shrink-0 text-dsa-2" />
          ) : (
            <span
              className={cn(
                "grid size-[30px] shrink-0 place-items-center rounded-full",
                tleRow && passed === total - 1 ? STATUS.tle.cls : STATUS.fail.cls,
              )}
            >
              <Icon name={tleRow ? "clock" : "x"} size={16} strokeWidth={2.6} />
            </span>
          )}
          <div className="min-w-0 flex-1" aria-live="polite">
            <p className="font-display text-[15px] font-semibold">
              {moduleError
                ? "Your code has an error"
                : failure
                  ? failure.title
                  : missing
                    ? "Something's missing"
                    : !settled
                      ? state.current
                        ? `Running test ${state.current} of ${total}…`
                        : state.rows.length
                          ? `Checking… ${Math.min(shown, total)} of ${total}`
                          : state.loading
                            ? "Loading your code…"
                            : "Starting the tests…"
                      : allPass
                        ? state.kind === "run"
                          ? `All ${total} examples passed`
                          : `All ${total} tests passed`
                        : `${passed} of ${total} ${state.kind === "run" ? "examples" : "tests"} passed`}
            </p>
            {settled && allPass && state.kind === "run" && <p className="text-xs text-muted">Now press Submit to run the hidden tests too.</p>}
          </div>
          {total > 0 && !moduleError && (
            <span className="font-mono text-xs text-muted tabular-nums">
              {passed}/{total}
            </span>
          )}
        </div>
        {total > 0 && !moduleError && (
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface-2">
            <motion.div
              className={cn("h-full origin-left rounded-full", allPass ? "bg-success" : "bg-dsa")}
              initial={false}
              animate={{ scaleX: total ? Math.min(shown, total) / total : 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 30 }}
            />
          </div>
        )}
      </div>

      {moduleError && (
        <div role="alert" className="px-4 py-4 sm:px-5">
          <p className="font-mono text-sm text-danger">
            {moduleError.type}
            {moduleError.line ? ` on line ${moduleError.line}` : ""}: {moduleError.message}
          </p>
          <p className="mt-2 text-sm text-ink-2">{moduleError.explanation}</p>
        </div>
      )}
      {missing && <p className="px-4 py-4 text-sm text-ink-2 sm:px-5">{missing}</p>}
      {topHint && (
        <motion.div
          initial={reduce ? false : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-b border-line px-4 py-3.5 sm:px-5"
        >
          <MistakeHint text={topHint} />
        </motion.div>
      )}
      {failure && (
        <p role="alert" className="border-b border-line px-4 py-3.5 text-sm text-ink-2 sm:px-5">
          {failure.detail}
        </p>
      )}

      {settled && tleRow && (
        <motion.div
          initial={reduce ? false : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex gap-3 border-b border-line bg-accent/10 px-4 py-3.5 sm:px-5"
          role="status"
        >
          <Icon name="clock" size={18} className="mt-0.5 shrink-0 text-accent-ink" />
          <p className="text-sm text-ink">{tleMessage(state, tleRow)}</p>
        </motion.div>
      )}

      {printed && (
        <details className="border-b border-line px-4 py-2.5 text-sm sm:px-5">
          <summary className="cursor-pointer text-muted">Printed while your code loaded</summary>
          <pre className="mt-2 max-h-40 overflow-auto font-mono text-xs whitespace-pre-wrap text-ink-2">{printed}</pre>
        </details>
      )}

      <ol className="divide-y divide-line">
        <AnimatePresence initial={false}>
          {rows.map((r) => (
            <ResultRow key={`${state.kind}-${r.i}`} row={r} shownHint={topHint} />
          ))}
        </AnimatePresence>
        {!settled &&
          Array.from({ length: Math.max(0, total - rows.length) }, (_, k) => {
            const i = rows.length + k + 1;
            const running = state.current === i || (k === 0 && state.current == null && !state.done);
            return (
              <li key={`p-${i}`} className="flex items-center gap-3 px-4 py-2.5 text-sm text-muted sm:px-5">
                <span className="grid size-[22px] shrink-0 place-items-center rounded-full border border-dashed border-line-2">
                  {running && <Spinner size={13} />}
                </span>
                Test {i}
              </li>
            );
          })}
      </ol>
    </section>
  );
}

function ResultRow({ row, shownHint }: { row: JudgeRow; shownHint?: string }) {
  const reduce = useReducedMotion();
  const st = STATUS[row.status];
  const failed = row.status === "fail" || row.status === "error" || row.status === "tle";
  const [open, setOpen] = useState(row.visible && failed);
  const label = row.visible ? `Test ${row.i}` : `Hidden test ${row.i}`;
  const friendly = row.error ? toFriendly(row.error) : null;
  const canOpen = row.visible && (row.input != null || friendly != null);

  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 420, damping: 32 }}
      className="px-4 py-2.5 sm:px-5"
    >
      <div className="flex items-center gap-3">
        <motion.span
          initial={reduce ? false : { scale: 0.4 }}
          animate={{ scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 500,
            damping: 22,
            delay: 0.05,
          }}
          className={cn("grid size-[22px] shrink-0 place-items-center rounded-full", st.cls)}
          role="img"
          aria-label={st.word}
        >
          <Icon name={st.icon} size={12} strokeWidth={3} />
        </motion.span>
        <div className="min-w-0 flex-1 text-sm">
          {canOpen ? (
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              className="group inline-flex max-w-full items-center gap-1.5 text-left"
            >
              <span className="font-medium text-ink">{label}</span>
              <span className="truncate text-muted">· {row.note}</span>
              <Icon name="chevronDown" size={14} className={cn("shrink-0 text-muted transition-transform", open && "rotate-180")} />
            </button>
          ) : (
            <span>
              <span className="font-medium text-ink">{label}</span> <span className="text-muted">· {row.note}</span>
            </span>
          )}
          {!row.visible && failed && (
            <p className="mt-0.5 text-[13px] text-ink-2">
              {label} {row.status === "tle" ? "was too slow" : row.status === "error" ? "crashed" : "failed"}: {row.note}
              {row.message && !row.message.startsWith("Didn't finish") ? `. ${row.message}` : ""}
              {friendly ? `. ${friendly.type}: ${friendly.message}${friendly.line ? ` (line ${friendly.line})` : ""}` : ""}
            </p>
          )}
          {(row.status === "skipped" || row.status === "broken") && row.message && <p className="mt-0.5 text-[13px] text-muted">{row.message}</p>}
          {!row.visible && failed && row.hint && row.hint !== shownHint && <MistakeHint text={row.hint} className="mt-2" />}
        </div>
        {row.large && <span className="hidden rounded-full border border-line px-2 py-0.5 text-[11px] text-muted sm:inline">big input</span>}
        {row.ms != null && <span className="w-14 text-right font-mono text-[11.5px] text-muted tabular-nums">{fmtMs(row.ms)}</span>}
      </div>

      <AnimatePresence initial={false}>
        {open && canOpen && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="mt-2.5 ml-[34px] space-y-2 text-[13px]"
          >
            {row.input != null && <Field label="Input" value={row.input} />}
            {row.diff ? (
              <PatternDiff diff={row.diff} />
            ) : (
              <>
                {row.expected != null && <Field label="Expected" value={row.expected} />}
                {row.got != null && row.status !== "error" && (
                  <Field label="Your output" value={row.got} tone={row.status === "pass" ? "ok" : "bad"} />
                )}
              </>
            )}
            {row.message && row.status !== "tle" && <p className="text-ink-2">{row.message}</p>}
            {row.hint && failed && row.hint !== shownHint && <MistakeHint text={row.hint} />}
            {friendly && (
              <p className="text-danger">
                {friendly.type}
                {friendly.line ? ` on line ${friendly.line}` : ""}: {friendly.message}
                <span className="mt-1 block text-ink-2">{friendly.explanation}</span>
              </p>
            )}
            {row.printed && <Field label="You printed" value={row.printed} />}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  );
}

function Field({ label, value, tone }: { label: string; value: string; tone?: "ok" | "bad" }) {
  return (
    <div>
      <p className="text-[11px] font-semibold tracking-wider text-muted uppercase">{label}</p>
      <pre
        className={cn(
          "mt-1 max-h-40 overflow-auto rounded-lg border bg-code px-3 py-2 font-mono text-[12.5px] whitespace-pre-wrap text-ink",
          tone === "bad" ? "border-danger/40" : tone === "ok" ? "border-success/40" : "border-line",
        )}
      >
        {value}
      </pre>
    </div>
  );
}

/** Printed-output problems: expected and yours, row by row, with differing rows highlighted. */
export function PatternDiff({ diff }: { diff: NonNullable<JudgeRow["diff"]> }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-line bg-code">
      <table className="w-full border-collapse font-mono text-[12.5px]">
        <thead>
          <tr className="text-left text-[11px] text-muted">
            <th className="w-8 px-2 py-1.5 font-normal">#</th>
            <th className="px-2 py-1.5 font-normal">Expected</th>
            <th className="px-2 py-1.5 font-normal">Yours</th>
          </tr>
        </thead>
        <tbody>
          {diff.map((d, k) => (
            <tr key={k} className={d.ok ? "" : "bg-danger/10"}>
              <td className="px-2 py-0.5 text-muted tabular-nums">{k + 1}</td>
              <td className="px-2 py-0.5 whitespace-pre text-ink"><Cell text={d.exp} none="(no row)" /></td>
              <td className={cn("px-2 py-0.5 whitespace-pre", d.ok ? "text-ink" : "text-danger")}>
                <Cell text={d.got} none="(missing)" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Cell({ text, none }: { text: string | null; none: string }) {
  if (text == null) return <span className="text-muted">{none}</span>;
  if (text === "") return <span className="text-muted italic">(empty line)</span>;
  return <>{text}</>;
}

function fmtMs(ms: number) {
  if (ms < 1) return "<1 ms";
  if (ms < 1000) return `${Math.round(ms)} ms`;
  return `${(ms / 1000).toFixed(1)} s`;
}
