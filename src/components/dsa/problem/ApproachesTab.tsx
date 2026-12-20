import { useMemo } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Paragraphs, Rich } from "@/components/lesson/RichText";
import { CodeBlock } from "@/components/lesson/CodeBlock";
import { TalkPlayer } from "@/components/talk/TalkPlayer";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
import type { Approach, ProblemContent } from "@/data/dsa/content-types";
import { approachTalk } from "@/data/dsa/problem-talk";
import { defaultVizInput, useDsaVisualizer } from "./VisualizeTab";
import { cn } from "@/lib/cn";

const TONE: Record<Approach["name"], string> = {
  Brute: "bg-surface-2 text-ink-2 border-line-2",
  Better: "bg-primary-2/12 text-primary-2 border-primary-2/30",
  Optimal: "bg-success/12 text-success border-success/30",
};

export const FAILS_TO_UNLOCK = 3;

/** "O(n log n): one sort" → "O(n log n)". */
function bigO(text: string) {
  return /^O\([^)]*\)/.exec(text)?.[0] ?? text;
}

/** Brute → Better → Optimal. Locked until the problem is solved or after 3 failed submissions. */
export function ApproachesTab({ content, unlocked, fails }: { content: ProblemContent; unlocked: boolean; fails: number }) {
  const approaches = content.approaches;
  const reduce = useReducedMotion();
  if (!unlocked) {
    const left = Math.max(0, FAILS_TO_UNLOCK - fails);
    return (
      <div className="grid place-items-center rounded-xl border border-dashed border-line-2 px-6 py-10 text-center">
        <span className="grid size-12 place-items-center rounded-2xl bg-surface-2 text-muted">
          <Icon name="lock" size={22} />
        </span>
        <p className="mt-4 font-display text-lg font-semibold">Try it yourself first</p>
        <p className="mt-1 max-w-sm text-sm text-muted">
          The full solutions open when you solve the problem, or after {FAILS_TO_UNLOCK} submissions that don't pass
          {fails > 0 ? ` (${left} to go)` : ""}. The hints are there if you're stuck.
        </p>
        <div className="mt-5 flex gap-1.5" aria-hidden="true">
          {Array.from({ length: FAILS_TO_UNLOCK }, (_, i) => (
            <span key={i} className={cn("h-1.5 w-8 rounded-full", i < fails ? "bg-dsa" : "bg-surface-2")} />
          ))}
        </div>
      </div>
    );
  }
  return (
    <ol className="space-y-5">
      {approaches.map((a, i) => (
        <motion.li
          key={a.name}
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduce ? 0 : i * 0.08, type: "spring", stiffness: 340, damping: 30 }}
          className="rounded-xl border border-line bg-surface p-4 sm:p-5"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className={cn("rounded-full border px-2.5 py-0.5 text-xs font-semibold", TONE[a.name])}>{a.name}</span>
            <span className="rounded-full border border-line px-2.5 py-0.5 font-mono text-xs text-ink-2">Time {bigO(a.time)}</span>
            <span className="rounded-full border border-line px-2.5 py-0.5 font-mono text-xs text-ink-2">Space {bigO(a.space)}</span>
          </div>
          <Paragraphs items={a.idea} className="mt-3 space-y-2 text-[15px] text-ink-2" />
          <ListenAndWatch content={content} approach={a} />
          <dl className="mt-3 grid gap-1 text-sm sm:grid-cols-[auto_1fr] sm:gap-x-3">
            <dt className="text-muted">Time</dt>
            <dd className="text-ink-2">{a.time}</dd>
            <dt className="text-muted">Space</dt>
            <dd className="text-ink-2">{a.space}</dd>
          </dl>
          {a.why && (
            <p className="mt-3 flex gap-2 rounded-lg bg-success/8 px-3 py-2 text-sm text-ink-2">
              <Icon name="sparkles" size={15} className="mt-0.5 shrink-0 text-success" />
              <span>
                <span className="font-semibold text-ink">Why it's better: </span>
                <Rich text={a.why} />
              </span>
            </p>
          )}
        </motion.li>
      ))}
    </ol>
  );
}

/** Hear this approach explained, then step through it on the problem's small example input. */
function ListenAndWatch({ content, approach }: { content: ProblemContent; approach: Approach }) {
  const { go, running, note, player, open, close } = useDsaVisualizer(content);
  const input = content.vizCall ? null : defaultVizInput(content);
  const talk = useMemo(() => approachTalk(approach), [approach]);
  const watch = () => {
    if (!open && !running) void go(approach.code, input ?? "");
  };
  return (
    <div className="mt-3 space-y-3">
      <TalkPlayer
        talk={talk}
        tone="dsa"
        title="Hear it explained"
        next="Next, watch the code run line by line."
        onWatch={watch}
        watchLabel="Watch it run"
      />
      {/* While it runs, the player shows this code with the running line marked. */}
      {!open && <CodeBlock code={approach.code} />}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <Button variant="dsa" size="sm" onClick={() => (open ? close() : void go(approach.code, input ?? ""))} disabled={running}>
          {running ? <Spinner size={14} /> : <Icon name={open ? "x" : "eye"} size={15} />} {open ? "Close" : "Watch it run"}
        </Button>
        {!open && (
          <span className="min-w-0 text-xs text-muted">
            {input !== null ? (
              <>
                on <span className="font-mono text-ink-2">{input.length > 48 ? input.slice(0, 46) + "…" : input}</span>
              </>
            ) : (
              "on the example calls"
            )}
          </span>
        )}
      </div>
      {note && (
        <p role="status" className="rounded-xl border border-line bg-surface-2 px-3.5 py-2.5 text-sm text-ink-2">
          {note}
        </p>
      )}
      {/* On phones the player takes the card's full width (its own padding is enough). */}
      {player && <div className="-mx-3 sm:mx-0">{player}</div>}
    </div>
  );
}
