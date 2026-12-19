/**
 * Audio guides: a short talk for every Python lesson, read aloud by the browser's voice with the
 * words lit up as they're spoken. Written for the ear: short sentences, one idea per part, a story
 * first, and two questions on the way where the talk waits for an answer.
 *
 * Text can use `code` and **bold**; symbols are read as words ("`x += 1`" → "x plus equals 1", see
 * src/lib/speech/speakable.ts). `npm run check:talks` checks the shape (add `-- --say <id>` to read
 * how a talk sounds); `npm run verify` runs the code.
 */
export interface TalkSay {
  say: string;
  /** Shown while this part is spoken. Must run without errors. */
  code?: string;
}

export interface TalkAsk {
  ask: string;
  /** With code, the right option must be exactly what it prints (checked by `npm run verify`). */
  code?: string;
  options: string[];
  answer: number;
  /** Said after a right answer. */
  right: string;
  /** Said after a wrong one: explain, don't scold. */
  wrong: string;
}

/** A plain string is a part with nothing but words. */
export type TalkPart = string | TalkSay | TalkAsk;
export type Talk = TalkPart[];

export const isAsk = (p: TalkPart): p is TalkAsk => typeof p !== "string" && "ask" in p;
