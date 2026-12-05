import { useState } from "react";
import { CodeEditor } from "@/components/editor/CodeEditor";
import { RunButton } from "@/components/editor/RunButton";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/layout/PageHeader";
import { JudgeResults } from "@/components/dsa/judge/JudgeResults";
import { useJudge } from "@/components/dsa/judge/useJudge";
import { JUDGE_SAMPLES } from "@/data/dsa/judgeSamples";

/** Dev-only page (/dsa/lab): try every judge mode with good, wrong and slow solutions. */
export default function JudgeLab() {
  const [sampleId, setSampleId] = useState(JUDGE_SAMPLES[0].id);
  const sample = JUDGE_SAMPLES.find((s) => s.id === sampleId)!;
  const [code, setCode] = useState(sample.starter);
  const { state, judge, reset, running, stop } = useJudge();

  const pick = (id: string) => {
    const s = JUDGE_SAMPLES.find((x) => x.id === id)!;
    setSampleId(id);
    setCode(s.starter);
    reset();
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <PageHeader tone="dsa" eyebrow="Dev only" title="Judge lab" subtitle="Every judge mode, with good, wrong and slow solutions." />
      <div className="mt-6 flex flex-wrap gap-2">
        {JUDGE_SAMPLES.map((s) => (
          <Button key={s.id} size="sm" variant={s.id === sampleId ? "dsa" : "secondary"} onClick={() => pick(s.id)} data-sample={s.id}>
            {s.title}
          </Button>
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="min-w-0 space-y-3">
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="ghost" onClick={() => setCode(sample.starter)}>
              Starter
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setCode(sample.good)} data-load="good">
              Good
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setCode(sample.bad)} data-load="bad">
              Wrong
            </Button>
            {sample.slow && (
              <Button size="sm" variant="ghost" onClick={() => setCode(sample.slow!)} data-load="slow">
                Slow
              </Button>
            )}
            <Button
              size="sm"
              variant="ghost"
              data-load="forever"
              onClick={() => setCode(sample.starter.replace(/pass\n/, "while True:\n        pass\n"))}
            >
              Endless loop
            </Button>
            <Button size="sm" variant="ghost" data-load="top-loop" onClick={() => setCode(`while True:\n    pass\n\n${sample.good}`)}>
              Loop outside
            </Button>
            <Button
              size="sm"
              variant="ghost"
              data-load="top-big"
              onClick={() => setCode(`head = build_list(range(100_000))\nhead = None\n\n${sample.good}`)}
            >
              Big list outside
            </Button>
          </div>
          <CodeEditor value={code} onChange={setCode} minLines={14} onRun={() => void judge(code, sample.spec, "run")} ariaLabel="Code" />
          <div className="flex flex-wrap gap-2">
            <RunButton
              running={running}
              onClick={() => (running ? stop() : void judge(code, sample.spec, "run"))}
              label="Run examples"
              variant="secondary"
            />
            <RunButton running={running} onClick={() => (running ? stop() : void judge(code, sample.spec, "submit"))} label="Submit" icon="check" />
          </div>
        </div>
        <div className="min-w-0">
          {state ? <JudgeResults state={state} /> : <p className="text-sm text-muted">Run something to see the results here.</p>}
        </div>
      </div>
    </div>
  );
}
