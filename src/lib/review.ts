import type { Lesson, QuizQuestion } from "@/content/types";

/** Lessons in one daily review session (two questions each, about three minutes). */
export const REVIEW_SESSION = 5;
export const QUESTIONS_PER_LESSON = 2;

export interface ReviewQuestion extends QuizQuestion {
  /** A "What will this print?" question: options are program output. */
  output?: boolean;
}

function hash(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h >>> 0;
}

function shuffle<T>(items: T[], seed: number): T[] {
  const out = items.slice();
  let s = seed || 1;
  for (let i = out.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    const j = s % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * Two questions for a lesson's review, from its quiz and its "What will this print?" snippet.
 * Each review stage starts at a different question, so the same lesson asks something new next time.
 * Options are shuffled (the same way all day), so learners recall the answer, not its position.
 */
export function reviewQuestions(lesson: Lesson, stage: number, day: string): ReviewQuestion[] {
  const pool: ReviewQuestion[] = [
    ...lesson.quiz,
    {
      question: "What will this print?",
      code: lesson.predict.code,
      options: lesson.predict.options,
      answer: lesson.predict.answer,
      explanation: lesson.predict.explanation,
      output: true,
    },
  ];
  const start = (stage * QUESTIONS_PER_LESSON + (hash(lesson.id) % pool.length)) % pool.length;
  const picked = Array.from({ length: Math.min(QUESTIONS_PER_LESSON, pool.length) }, (_, k) => pool[(start + k) % pool.length]);
  return picked.map((q, k) => {
    const order = shuffle(
      q.options.map((_, i) => i),
      hash(`${lesson.id}|${day}|${k}`),
    );
    return { ...q, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) };
  });
}
