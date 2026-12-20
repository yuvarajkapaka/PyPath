import type { Talk } from "../../content/talk.ts";
import type { Approach, ProblemContent } from "./content-types.ts";

/**
 * Audio for the DSA problem pages, read straight from the text on the page (nothing to write per
 * problem). `npm run check:talks` reads every one; add `-- --say <problem id>` to see how it sounds.
 */

const stop = (s: string) => (/[.!?]["'”’)]*$/.test(s.trim()) ? s.trim() : `${s.trim()}.`);

/** The story, the task, one worked example and the speed to aim for. Never gives the method away. */
export function problemTalk(content: ProblemContent): Talk {
  const ex = content.examples[0];
  const shown = content.judge.mode === "stdout" ? "prints" : "answer";
  return [
    stop(content.story),
    ...content.task.map(stop),
    ...(ex ? [{ say: `Here's an example. ${stop(ex.why)}`, code: `# input\n${ex.input}\n# ${shown}\n${ex.output}` }] : []),
    content.judge.complexity ? `Aim for ${stop(content.judge.complexity)} Now try it yourself.` : "Now try it yourself.",
  ];
}

/** One approach: the idea, what it costs, and why it beats the one before. */
export function approachTalk(a: Approach): Talk {
  return [...a.idea.map(stop), `Time: ${stop(a.time)} Space: ${stop(a.space)}`, ...(a.why ? [stop(a.why)] : [])];
}
