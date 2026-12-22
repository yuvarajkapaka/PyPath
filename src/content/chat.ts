/**
 * Scene chats: what the two buddies say at each step of a "Picture it" scene.
 * Mithu (the parrot) explains and points; Bindu (the little snake) asks what a beginner would ask.
 *
 * One list of lines per frame, in order. A line starting with "B: " is Bindu's, the rest are Mithu's.
 * Written for the ear: short sentences, one idea each. Mithu points at what's being said by matching
 * the words with the picture (src/components/visual/aim.ts), so write names and values exactly as the
 * picture shows them, in `code`. "line 3" and "index 2" work too.
 * When the words don't name the thing, pin it: "@{f/s:0}What goes in?" points at step 0 of panel "f".
 *
 * "B?: " makes it a question for the learner too ("Bindu asks you"). The choices go at the end in
 * square brackets, the right one first: "B?: So the equals sign means they're equal? [No | Yes]".
 * Playing stops there until the learner answers (or asks Mithu to tell), Bindu reacts, and the
 * next line, Mithu's, explains. So that line must give the answer and the reason. At most two a scene.
 *
 * `npm run check:talks` checks them; `-- --aim <id>` prints where each word points.
 */
import type { SceneVisual } from "./visual.ts";
import { tokenize } from "../lib/speech/speakable.ts";

export type Chats = Record<string, string[][]>;

export interface ChatLine {
  by: "mithu" | "bindu";
  text: string;
  /** Word (token) index → the part of the picture to point at from that word on. */
  pins?: Record<number, string>;
  /** "B?: " lines: Bindu turns to the learner. `options[answer]` is the right choice. */
  ask?: { options: string[]; answer: number };
}

/** The choices of a "B?: " line, in the order they're shown: Yes before No, anything else shuffled by the text. */
function askOf(choices: string): ChatLine["ask"] {
  const all = choices.split("|").map((c) => c.trim());
  const right = all[0];
  const yesNo = all.length === 2 && all.every((c) => /^(yes|no)\b/i.test(c));
  const options = yesNo
    ? [...all].sort((a, b) => (/^yes/i.test(a) ? -1 : /^yes/i.test(b) ? 1 : 0))
    : [...all].sort((a, b) => hash(a + right) - hash(b + right));
  return { options, answer: options.indexOf(right) };
}

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

export function chatLine(raw: string): ChatLine {
  const asks = raw.startsWith("B?: ");
  const by = asks || raw.startsWith("B: ") ? "bindu" : "mithu";
  let body = asks ? raw.slice(4) : by === "bindu" ? raw.slice(3) : raw;
  let ask: ChatLine["ask"];
  const choices = asks ? /\s*\[([^\]]+)\]\s*$/.exec(body) : null;
  if (choices) {
    ask = askOf(choices[1]);
    body = body.slice(0, choices.index);
  } else if (asks) ask = { options: [], answer: -1 }; // no choices written: check:talks says so

  let text = "";
  let pins: ChatLine["pins"];
  // Split on the pins: text, address, text, address, text…
  body.split(/@\{([^}]+)\}/).forEach((part, i) => {
    if (i % 2) (pins ??= {})[tokenize(text).length] = part;
    else text += part;
  });
  return ask ? { by, text, pins, ask } : { by, text, pins };
}

/** Put a chat on the frames it belongs to. */
export function withChat(visual: SceneVisual, chat: string[][] | undefined): SceneVisual {
  return { ...visual, frames: visual.frames.map((f, i) => ({ ...f, chat: chat?.[i]?.map(chatLine) })) };
}

/** The same for a whole level of lessons. */
export function withChats(visuals: Record<string, SceneVisual>, chats: Chats): Record<string, SceneVisual> {
  return Object.fromEntries(Object.entries(visuals).map(([id, v]) => [id, withChat(v, chats[id])]));
}
