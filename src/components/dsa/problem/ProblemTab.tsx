import { useMemo } from "react";
import { Paragraphs, Rich } from "@/components/lesson/RichText";
import { TalkPlayer } from "@/components/talk/TalkPlayer";
import { Icon } from "@/components/ui/Icon";
import type { ProblemContent } from "@/data/dsa/content-types";
import { problemTalk } from "@/data/dsa/problem-talk";
import type { DsaItem } from "@/data/dsa/types";
import { ExternalLinks } from "./ItemHeader";
import { PatternDraw } from "./PatternDraw";

export function ProblemTab({ item, content }: { item: DsaItem; content: ProblemContent }) {
  const isPattern = content.judge.mode === "stdout";
  const talk = useMemo(() => problemTalk(content), [content]);
  return (
    <div className="space-y-6">
      <TalkPlayer talk={talk} tone="dsa" title="Listen to this problem" next="Now write your solution. The hints are there if you get stuck." />

      <p className="flex gap-3 rounded-xl border border-dsa/25 bg-dsa/8 px-4 py-3 text-[15px] text-ink">
        <Icon name="sparkles" size={18} className="mt-0.5 shrink-0 text-dsa-2" />
        <span className="italic">{content.story}</span>
      </p>

      <Paragraphs items={content.task} className="space-y-3 text-[15px] leading-relaxed text-ink-2" />

      {content.judge.complexity && (
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-sm text-ink-2">
          <Icon name="clock" size={14} className="text-muted" /> Aim for <span className="font-mono font-semibold text-ink">{content.judge.complexity}</span>
        </p>
      )}

      <section aria-labelledby="examples-h">
        <h2 id="examples-h" className="font-display text-base font-semibold">
          Examples
        </h2>
        <div className="mt-3 space-y-3">
          {content.examples.map((ex, i) => (
            <div key={i} className="rounded-xl border border-line bg-surface p-4">
              <p className="text-xs font-semibold tracking-wider text-muted uppercase">Example {i + 1}</p>
              <dl className="mt-2 grid gap-2 text-sm sm:grid-cols-[auto_1fr] sm:gap-x-4">
                <dt className="text-muted">Input</dt>
                <dd className="min-w-0">
                  <code className="font-mono break-words whitespace-pre-wrap text-ink">{ex.input}</code>
                </dd>
                <dt className="text-muted">{isPattern ? "Prints" : "Output"}</dt>
                <dd className="min-w-0">
                  {isPattern ? (
                    <pre className="overflow-x-auto font-mono text-ink">{ex.output}</pre>
                  ) : (
                    <code className="font-mono break-words whitespace-pre-wrap text-ink">{ex.output}</code>
                  )}
                </dd>
                <dt className="text-muted">Why</dt>
                <dd className="text-ink-2">
                  <Rich text={ex.why} />
                </dd>
              </dl>
            </div>
          ))}
        </div>
      </section>

      {isPattern && content.examples[0] && <PatternDraw text={content.examples[0].output} label={`Watch ${content.examples[0].input} draw`} />}

      <section aria-labelledby="constraints-h">
        <h2 id="constraints-h" className="font-display text-base font-semibold">
          Constraints
        </h2>
        <ul className="mt-2 space-y-1 text-sm text-ink-2">
          {content.constraints.map((c, i) => (
            <li key={i} className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-dsa-2" />
              <span className="font-mono">{c}</span>
            </li>
          ))}
        </ul>
      </section>

      <ExternalLinks item={item} className="border-t border-line pt-5" />
    </div>
  );
}
