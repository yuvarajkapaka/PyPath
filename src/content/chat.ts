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
}

export function chatLine(raw: string): ChatLine {
  const by = raw.startsWith("B: ") ? "bindu" : "mithu";
  let text = "";
  let pins: ChatLine["pins"];
  // Split on the pins: text, address, text, address, text…
  (by === "bindu" ? raw.slice(3) : raw).split(/@\{([^}]+)\}/).forEach((part, i) => {
    if (i % 2) (pins ??= {})[tokenize(text).length] = part;
    else text += part;
  });
  return { by, text, pins };
}

/** Put a chat on the frames it belongs to. */
export function withChat(visual: SceneVisual, chat: string[][] | undefined): SceneVisual {
  return { ...visual, frames: visual.frames.map((f, i) => ({ ...f, chat: chat?.[i]?.map(chatLine) })) };
}

/** The same for a whole level of lessons. */
export function withChats(visuals: Record<string, SceneVisual>, chats: Chats): Record<string, SceneVisual> {
  return Object.fromEntries(Object.entries(visuals).map(([id, v]) => [id, withChat(v, chats[id])]));
}
