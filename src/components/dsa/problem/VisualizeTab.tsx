import { useCallback, useId, useState } from "react";
import { TracePlayer } from "@/components/visualize/TracePlayer";
import { StructurePanel } from "@/components/visualize/ds/StructurePanel";
import { StaticCode } from "@/components/editor/StaticCode";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Spinner } from "@/components/ui/Spinner";
import { useCodeRunner } from "@/hooks/usePython";
import { toFriendly, type FriendlyError } from "@/python/friendlyErrors";
import type { TraceData } from "@/python/protocol";
import type { ProblemContent } from "@/data/dsa/content-types";

/** The Python lines that call the learner's function on the custom input. */
export function vizCallLines(content: ProblemContent, input: string): string {
  const j = content.judge;
  if (content.vizCall) return content.vizCall;
  if (j.mode === "stdout") return `${j.fn}(${input})`;
  if (j.mode === "ops")
    return `ops, params = (${input})\nobj = ${j.cls}(*params[0])\nfor name, p in zip(ops[1:], params[1:]):\n    print(name, pretty(getattr(obj, name)(*p)))`;
  if (j.mode === "inplace") {
    const arg = j.arg ?? 0;
    if (Array.isArray(arg)) return `args = (${input},)\n${j.fn}(*args)\nprint(pretty([${arg.map((k) => `args[${k}]`).join(", ")}]))`;
    if (j.prefix) return `args = (${input},)\nk = ${j.fn}(*args)\nprint(k, pretty(args[${arg}][:k]))`;
    return `args = (${input},)\n${j.fn}(*args)\nprint(pretty(args[${arg}]))`;
  }
  return `result = ${j.fn}(${input})\nprint(pretty(result))`;
}

/** Records a DSA trace of some code on an input, and holds the player's state. */
export function useDsaVisualizer(content: ProblemContent) {
  const [viz, setViz] = useState<{ trace: TraceData; error: FriendlyError | null; code: string } | null>(null);
  const [step, setStep] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  const { run, running } = useCodeRunner();

  const go = useCallback(
    async (code: string, input: string) => {
      setNote(null);
      setViz(null);
      const src = `${code.replace(/\s+$/, "")}\n\n# ---- your input ----\n${vizCallLines(content, input)}\n`;
      const res = await run({ code: src, mode: "trace-dsa" });
      if (res.trace && res.trace.steps.length > 0) {
        setStep(0);
        setViz({ trace: res.trace, error: res.error ? toFriendly(res.error) : null, code: src });
        if (res.trace.truncated) setNote("That's a long run, so only the first 2,000 steps were recorded. Try a smaller input to see the whole thing.");
      } else if (res.status === "timeout") {
        setNote("The code didn't finish. Is there a loop that never ends?");
      } else if (res.error) {
        const f = toFriendly(res.error);
        setNote(`${f.type}${f.line ? ` on line ${f.line}` : ""}: ${f.message}`);
      } else {
        setNote("Nothing to show: write some code in the editor first.");
      }
    },
    [content, run],
  );

  const cur = viz?.trace.steps[Math.min(step, viz.trace.steps.length - 1)];
  const shown = viz?.code.replace(/\s+$/, "") ?? "";
  const player = viz && cur && (
    <TracePlayer
      trace={viz.trace}
      error={viz.error}
      index={step}
      onIndex={setStep}
      onExit={() => setViz(null)}
      codeLines={viz.code.split("\n")}
      maxHeight={460}
      aside={<StructurePanel trace={viz.trace} index={step} />}
      code={
        <StaticCode
          code={shown}
          maxLines={9}
          highlightLine={cur.line}
          errorLine={viz.error?.line}
          className="text-[13px]"
          aria-label="The code being run, with the line about to run marked"
        />
      }
    />
  );
  return { go, running, note, player, open: viz !== null, close: () => setViz(null) };
}

/** The input "Visualize" starts with: the problem's own small input, or its first visible test. */
export function defaultVizInput(content: ProblemContent) {
  return content.vizInput ?? content.judge.tests.find((t) => t.visible && t.args)?.args ?? "";
}

/** Step through your own code on a small input you choose. */
export function VisualizeTab({ content, code }: { content: ProblemContent; code: string }) {
  const [input, setInput] = useState(() => defaultVizInput(content));
  const { go: visualize, running, note, player } = useDsaVisualizer(content);
  const inputId = useId();
  const go = () => visualize(code, input);

  const fnLabel = content.judge.mode === "ops" ? content.judge.cls : content.judge.fn;
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted">
        Run <span className="font-mono text-ink-2">{fnLabel}</span> from the editor on a small input and step through it line by line, watching the variables change.
      </p>
      {!content.vizCall && (
        <div>
          <label htmlFor={inputId} className="text-sm font-medium text-ink">
            Input (the arguments, as Python)
          </label>
          <div className="mt-1.5 flex flex-wrap gap-2">
            <input
              id={inputId}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") void go();
              }}
              spellCheck={false}
              className="min-w-0 flex-1 rounded-xl border border-line bg-code px-3 py-2 font-mono text-sm text-ink focus:border-dsa focus:outline-none"
            />
            <Button variant="dsa" size="sm" onClick={() => void go()} disabled={running}>
              {running ? <Spinner size={14} /> : <Icon name="eye" size={15} />} Visualize
            </Button>
          </div>
        </div>
      )}
      {content.vizCall && (
        <Button variant="dsa" size="sm" onClick={() => void go()} disabled={running}>
          {running ? <Spinner size={14} /> : <Icon name="eye" size={15} />} Visualize the example calls
        </Button>
      )}
      {note && (
        <p role="status" className="rounded-xl border border-line bg-surface px-3.5 py-2.5 text-sm text-ink-2">
          {note}
        </p>
      )}
      {player}
    </div>
  );
}
