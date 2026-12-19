import type { SceneVisual } from "./visual.ts";
import type { Talk } from "./talk.ts";

/**
 * Lesson content types.
 *
 * Text fields support a tiny bit of formatting:
 *   `code`     -> inline code
 *   **bold**   -> bold
 * Arrays of strings become separate paragraphs (or bullets).
 */

/** 4 = "Python for DSA", the bridge into the DSA track (opens after Level 1). */
export type LevelId = 1 | 2 | 3 | 4;
export type Difficulty = "easy" | "medium" | "tricky";

export interface Exercise {
  /** Unique across the whole app, e.g. "variables-1". Used to save progress. */
  id: string;
  title: string;
  difficulty: Difficulty;
  /** What to do, in plain words. */
  prompt: string[];
  starter: string;
  /**
   * Hidden tests: Python assert statements that run after the user's code.
   * They can use the user's variables and functions, plus:
   *   __output__  everything printed, as one string
   *   __lines__   printed lines (trailing spaces removed)
   *   __source__  the user's code as text
   * Every assert needs a plain-English message.
   */
  tests: string;
  /** Exactly two hints; they unlock one at a time. */
  hints: [string, string];
  /** Unlocks after two failed checks. Must pass the tests (checked by `npm run verify`). */
  solution: string;
  /** Lines for input(), one per line. Checks always use these. */
  stdin?: string;
}

export interface QuizQuestion {
  question: string;
  /** Optional code shown with the question. */
  code?: string;
  options: string[];
  /** Index of the correct option. */
  answer: number;
  /** Shown after answering: why the answer is right. */
  explanation: string;
}

export interface Lesson {
  /** URL slug, unique, e.g. "print-and-variables". */
  id: string;
  level: LevelId;
  title: string;
  /** One short line for the map and cards. */
  summary: string;
  /** Short code-ish label shown on the map node, e.g. "print()". */
  glyph: string;
  /** Topic tag used for filters, e.g. "Strings". */
  topic: string;
  minutes: number;
  kind?: "lesson" | "project";
  /** "outline": shorter content, ready to expand later. */
  depth?: "full" | "outline";

  /** 1. The idea: 2–4 short sentences, then a real-world example. */
  idea: {
    text: string[];
    example: { title: string; text: string[] };
  };

  /** "Picture it": a step-by-step picture of the idea, shown under it (see visual.ts). */
  visual?: SceneVisual;

  /** The audio guide: a short spoken version of the idea, with two questions (see talk.ts). */
  talk?: Talk;

  /** 2. See it work: a live, editable example. */
  example: {
    intro: string;
    code: string;
    stdin?: string;
    /** Things to try after running it. */
    tryThis?: string[];
  };

  /** 3. Key points (3–5) and one common beginner mistake. */
  keyPoints: string[];
  mistake: {
    title: string;
    wrong: string;
    right: string;
    why: string;
  };

  /** 4. Predict the output. `options[answer]` must equal the real output (checked by `npm run verify`). */
  predict: {
    code: string;
    options: string[];
    answer: number;
    explanation: string;
  };

  /** 5. Practice: easy, medium, a bit tricky. */
  exercises: [Exercise, Exercise, Exercise];

  /** 6. Quick quiz. */
  quiz: [QuizQuestion, QuizQuestion, QuizQuestion];
}

export interface LevelInfo {
  id: LevelId;
  name: string;
  tagline: string;
  color: string;
}

/** The fields the map, cards and headers need, without the lesson's content (see catalog.ts). */
export const META_KEYS = ["id", "level", "title", "summary", "glyph", "topic", "minutes", "kind", "depth"] as const;
export type LessonMeta = Pick<Lesson, (typeof META_KEYS)[number]> & { exerciseIds: string[] };
