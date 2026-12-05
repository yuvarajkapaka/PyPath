import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { CodeEditor } from "@/components/editor/CodeEditor";
import { RunButton } from "@/components/editor/RunButton";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { JudgeResults } from "@/components/dsa/judge/JudgeResults";
import { useJudge, type JudgeKind } from "@/components/dsa/judge/useJudge";
import { usePythonStatus } from "@/hooks/usePython";
import type { ProblemContent } from "@/data/dsa/content-types";
import type { DsaItem } from "@/data/dsa/types";
import { useDsa } from "@/store/dsaStore";
import { useProgress } from "@/store/progressStore";
import { celebrateStepIfCleared, xpFor } from "@/lib/dsa";
import { celebrate } from "@/store/celebrationStore";
import { burst } from "@/lib/confetti";
import { modKey } from "@/lib/platform";
import { ItemHeader, PrevNext } from "./ItemHeader";
import { Tabs, tabPanelProps, type TabDef } from "./Tabs";
import { ProblemTab } from "./ProblemTab";
import { HintsTab } from "./HintsTab";
import { ApproachesTab, FAILS_TO_UNLOCK } from "./ApproachesTab";
import { VisualizeTab } from "./VisualizeTab";
import { NotesTab } from "./NotesTab";
import { InterviewButton, InterviewPanel, useInterview } from "./Interview";

type TabId = "problem" | "hints" | "approaches" | "visualize" | "notes";

export function ProblemView({ item, content }: { item: DsaItem; content: ProblemContent }) {
  const p = useDsa((s) => s.items[item.id]);
  const saveCode = useDsa((s) => s.saveCode);
  const recordSubmit = useDsa((s) => s.recordSubmit);
  const awardXp = useProgress((s) => s.awardXp);
  const reduce = useReducedMotion();
  const idBase = useId();

  const [code, setCode] = useState(() => p?.code ?? content.starter);
  const [tab, setTab] = useState<TabId>("problem");
  const [choosing, setChoosing] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const interview = useInterview(item.id);
  const { state, judge, running, stop, reset } = useJudge();
  const python = usePythonStatus();
  const resultsRef = useRef<HTMLDivElement>(null);
  const codeRef = useRef(code);
  codeRef.current = code;

  // Save the code as you type (only once it differs from the starter).
  useEffect(() => {
    if (code === (p?.code ?? content.starter)) return;
    const t = setTimeout(() => saveCode(item.id, code), 600);
    return () => clearTimeout(t);
  }, [code, p?.code, content.starter, item.id, saveCode]);

  const solved = !!p?.solvedAt;
  const fails = p?.fails ?? 0;
  const approachesOpen = solved || fails >= FAILS_TO_UNLOCK;
  const tabs: TabDef<TabId>[] = [
    { id: "problem", label: "Problem" },
    ...(interview.active
      ? []
      : ([
          { id: "hints", label: "Hints" },
          {
            id: "approaches",
            label: (
              <>
                Approaches {!approachesOpen && <Icon name="lock" size={13} className="text-muted" />}
              </>
            ),
          },
        ] as TabDef<TabId>[])),
    { id: "visualize", label: "Visualize" },
    { id: "notes", label: "Notes" },
  ];
  const current: TabId = tabs.some((t) => t.id === tab) ? tab : "problem";

  const go = useCallback(
    async (kind: JudgeKind) => {
      if (running) return;
      const src = codeRef.current;
      const scrollTo = () => {
        const el = resultsRef.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (r.top > window.innerHeight - 120 || r.top < 60) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      };
      requestAnimationFrame(scrollTo);
      const { state: st, result } = await judge(src, content.judge, kind);
      if (kind !== "submit" || result.status === "stopped") return;
      const rows = st.rows.filter((r) => r.status !== "broken");
      const total = Math.max(rows.length, st.total);
      const passed = rows.filter((r) => r.status === "pass").length;
      const ok = result.status === "ok" && !!result.judge && !result.judge.missing && total > 0 && passed === total;
      const { first, reviewedTo } = recordSubmit(item.id, { passed, total, ok, tle: rows.some((r) => r.status === "tle") });
      if (ok) {
        interview.markSolved();
        if (first) {
          awardXp(xpFor(item));
          celebrateStepIfCleared(item.step);
        }
        if (reviewedTo !== undefined) celebrate({ kind: "review", itemId: item.id, stage: reviewedTo });
        if (!reduce) setTimeout(() => burst(resultsRef.current, first), 250);
      }
    },
    [running, judge, content.judge, recordSubmit, item, interview, awardXp, reduce],
  );

  const doReset = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      setTimeout(() => setConfirmReset(false), 3000);
      return;
    }
    setConfirmReset(false);
    setCode(content.starter);
    saveCode(item.id, content.starter);
    reset();
  };

  return (
    <Container className="max-w-[1400px] pt-6 pb-4">
      <ItemHeader item={item} compact actions={<InterviewButton api={interview} onOpen={() => setChoosing(true)} />} />
      <InterviewPanel api={interview} choosing={choosing} onClose={() => setChoosing(false)} />

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-start">
        {/* ---------------------------------------------------------- left: tabs */}
        <section
          aria-label="Problem details"
          className="glass min-w-0 rounded-[var(--radius-card)] lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:overflow-y-auto"
        >
          <div className="sticky top-0 z-10 rounded-t-[var(--radius-card)] bg-bg/85 px-3 pt-1 backdrop-blur-md sm:px-4">
            <Tabs tabs={tabs} value={current} onChange={setTab} idBase={idBase} label="Problem sections" />
          </div>
          <div {...tabPanelProps(idBase, current)} className="p-4 focus:outline-none sm:p-5">
            {current === "problem" && <ProblemTab item={item} content={content} />}
            {current === "hints" && <HintsTab id={item.id} hints={content.hints} />}
            {current === "approaches" && <ApproachesTab approaches={content.approaches} unlocked={approachesOpen} fails={fails} />}
            {current === "visualize" && <VisualizeTab content={content} code={code} />}
            {current === "notes" && <NotesTab id={item.id} />}
            <a
              href="#solution"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("solution")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
              }}
              className="mt-6 flex items-center justify-center gap-1.5 rounded-xl border border-dsa/30 bg-dsa/10 py-2.5 text-sm font-semibold text-dsa-2 lg:hidden"
            >
              Write your solution <Icon name="arrowRight" size={14} className="rotate-90" />
            </a>
          </div>
        </section>

        {/* ---------------------------------------------------------- right: editor + results */}
        <section id="solution" aria-label="Your solution" className="min-w-0 scroll-mt-20 space-y-4">
          <div className="glass overflow-hidden rounded-[var(--radius-card)]">
            <div className="flex items-center gap-2 border-b border-line px-4 py-2">
              <Icon name="code" size={15} className="text-muted" />
              <span className="font-mono text-sm text-ink-2">solution.py</span>
              <span className="ml-auto" />
              <Button size="sm" variant="ghost" onClick={doReset} title="Go back to the starter code">
                <Icon name="reset" size={14} /> {confirmReset ? "Click again to reset" : "Reset"}
              </Button>
            </div>
            <CodeEditor
              value={code}
              onChange={setCode}
              onRun={() => void go("run")}
              onCheck={() => void go("submit")}
              minLines={14}
              maxLines={32}
              ariaLabel={`Code editor for ${item.title}`}
            />
            <div className="flex flex-wrap items-center gap-2 border-t border-line px-4 py-3">
              <RunButton running={running && state?.kind === "run"} disabled={running} onClick={() => void go("run")} label="Run examples" variant="secondary" />
              <RunButton running={running && state?.kind === "submit"} disabled={running} onClick={() => void go("submit")} label="Submit" icon="check" variant="dsa" />
              {running && (
                <Button size="sm" variant="ghost" onClick={stop}>
                  <Icon name="x" size={14} /> Stop
                </Button>
              )}
              <p className="ml-auto hidden text-xs text-muted sm:block">
                {python.phase === "loading" ? (
                  "Python is loading…"
                ) : (
                  <>
                    <kbd className="font-mono">{modKey}+Enter</kbd> examples · <kbd className="font-mono">{modKey}+Shift+Enter</kbd> submit
                  </>
                )}
              </p>
            </div>
          </div>
          <div ref={resultsRef} className="scroll-mt-24">
            {state ? (
              <JudgeResults state={state} />
            ) : (
              <p className="rounded-[var(--radius-card)] border border-dashed border-line-2 px-5 py-6 text-center text-sm text-muted">
                <strong className="text-ink-2">Run examples</strong> checks the visible examples. <strong className="text-ink-2">Submit</strong> runs every test,
                including hidden edge cases and big inputs.
              </p>
            )}
          </div>
        </section>
      </div>
      <PrevNext item={item} />
    </Container>
  );
}
