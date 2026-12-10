import { create } from "zustand";
import { persist } from "zustand/middleware";
import { celebrate } from "./celebrationStore";
import { BADGES, type BadgeContext } from "@/content/badges";
import type { Difficulty } from "@/content/types";
import { addDays, dayKey, REVIEW_DAYS, REVIEW_MASTERED } from "@/lib/spaced";

// ------------------------------------------------------------------ XP ---
export const XP = {
  exercise: { easy: 10, medium: 15, tricky: 20 } satisfies Record<Difficulty, number>,
  quizCorrect: 5,
  predictCorrect: 5,
  /** Each finished lesson passed in a daily review. */
  review: 10,
  lessonComplete: 25,
  challenge: { easy: 15, medium: 25, tricky: 35 } satisfies Record<Difficulty, number>,
};

/** Level n needs 100 + 50·(n−1) XP more than level n−1. */
export function levelInfo(xp: number) {
  let level = 1;
  let floor = 0;
  let need = 100;
  while (xp >= floor + need) {
    floor += need;
    level++;
    need = 100 + 50 * (level - 1);
  }
  return { level, into: xp - floor, need, progress: (xp - floor) / need };
}

// --------------------------------------------------------------- dates ---
export { dayKey };
function daysBetween(a: string, b: string) {
  const [ay, am, ad] = a.split("-").map(Number);
  const [by, bm, bd] = b.split("-").map(Number);
  return Math.round((Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / 86_400_000);
}

// --------------------------------------------------------------- state ---
export interface ExerciseProgress {
  code?: string;
  attempts: number;
  hints: number;
  solved: boolean;
  usedSolution?: boolean;
  solutionShown?: boolean;
}

export interface QuizProgress {
  answers: (number | null)[];
  right: boolean[];
  /** XP already given for these question indexes. */
  rewarded: number[];
  /** All answers were right at some point. */
  perfect?: boolean;
}

export interface Snippet {
  id: string;
  name: string;
  code: string;
  updatedAt: number;
}

interface ProgressData {
  exercises: Record<string, ExerciseProgress>;
  quizzes: Record<string, QuizProgress>;
  predicts: Record<string, { choice: number; correct: boolean }>;
  completed: Record<string, number>;
  xp: number;
  streak: { count: number; best: number; lastDay: string | null };
  activeDays: string[];
  badges: Record<string, number>;
  stats: { runs: number; errorsFixed: number; checksPassed: number; perfectQuizzes: number; predictsRight: number };
  lastLesson: string | null;
  snippets: Snippet[];
  /** Map nodes whose "unlock" animation has already played. */
  seenUnlocks: string[];
  /** Daily review of finished lessons (spaced repetition). Missing = not reviewed yet (see lessonReview). */
  reviews: Record<string, LessonReview>;
}

/** Stage 0–3: due after 1, 3, 7, 15 days. Stage 4 = mastered (no due date). */
export interface LessonReview {
  stage: number;
  due: string;
}

/** A finished lesson's review state. Lessons finished before reviews existed start at stage 0, due the day after finishing. */
export function lessonReview(s: Pick<ProgressData, "reviews" | "completed">, id: string): LessonReview | null {
  const r = s.reviews?.[id];
  if (r) return r;
  const at = s.completed[id];
  return at ? { stage: 0, due: addDays(REVIEW_DAYS[0], new Date(at)) } : null;
}

/** Finished lessons due for review on `today`, the most overdue first. */
export function dueReviews(s: Pick<ProgressData, "reviews" | "completed">, today = dayKey()): string[] {
  return Object.keys(s.completed)
    .map((id) => ({ id, r: lessonReview(s, id) }))
    .filter((x): x is { id: string; r: LessonReview } => !!x.r && x.r.stage < REVIEW_MASTERED && x.r.due <= today)
    .sort((a, b) => a.r.due.localeCompare(b.r.due) || a.r.stage - b.r.stage)
    .map((x) => x.id);
}

export { REVIEW_DAYS, REVIEW_MASTERED };

interface ProgressActions {
  saveCode: (exId: string, code: string) => void;
  /** Record a Check. Returns the XP earned (0 if already solved). */
  recordCheck: (args: { exId: string; lessonId?: string; difficulty: Difficulty; passed: boolean; challenge?: boolean; lessonExerciseIds?: string[] }) => number;
  unlockHint: (exId: string) => void;
  showSolution: (exId: string) => void;
  answerQuiz: (lessonId: string, index: number, choice: number, correct: boolean, total: number) => number;
  resetQuiz: (lessonId: string) => void;
  recordPredict: (lessonId: string, choice: number, correct: boolean) => number;
  /** Track runs for "First Run" and "Bug Squasher" (an error followed by a clean run in the same editor). */
  recordRun: (editorKey: string, hadError: boolean) => void;
  /** XP earned outside the Python lessons (the DSA track). Same streak, level-ups and badges. */
  awardXp: (amount: number) => void;
  visitLesson: (lessonId: string) => void;
  markUnlocksSeen: (ids: string[]) => void;
  saveSnippet: (s: Snippet) => void;
  deleteSnippet: (id: string) => void;
  resetAll: () => void;
  /** Grade one lesson in a daily review. Passing moves it to the next interval; a miss brings it back tomorrow. */
  recordLessonReview: (lessonId: string, passed: boolean) => { stage: number; xp: number };
}

export type ProgressState = ProgressData & ProgressActions;

const initial: ProgressData = {
  exercises: {},
  quizzes: {},
  predicts: {},
  completed: {},
  xp: 0,
  streak: { count: 0, best: 0, lastDay: null },
  activeDays: [],
  badges: {},
  stats: { runs: 0, errorsFixed: 0, checksPassed: 0, perfectQuizzes: 0, predictsRight: 0 },
  lastLesson: null,
  snippets: [],
  seenUnlocks: [],
  reviews: {},
};

const editorsWithError = new Set<string>();

export const emptyExercise: ExerciseProgress = { attempts: 0, hints: 0, solved: false };

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => {
      /** Add XP, bump the streak, then check for level-ups and badges. */
      function gain(amount: number, extra: Partial<ProgressData> = {}) {
        const before = get();
        const today = dayKey();
        let streak = before.streak;
        let activeDays = before.activeDays;
        if (amount > 0 && streak.lastDay !== today) {
          const gap = streak.lastDay ? daysBetween(streak.lastDay, today) : Infinity;
          const count = gap === 1 ? streak.count + 1 : 1;
          streak = { count, best: Math.max(streak.best, count), lastDay: today };
          activeDays = [...activeDays.slice(-59), today];
          celebrate({ kind: "streak", count });
        }
        const xp = before.xp + amount;
        set({ ...extra, xp, streak, activeDays });
        if (amount > 0) celebrate({ kind: "xp", amount });
        const lvBefore = levelInfo(before.xp).level;
        const lvAfter = levelInfo(xp).level;
        if (lvAfter > lvBefore) celebrate({ kind: "level", level: lvAfter });
        checkBadges();
      }

      function checkBadges() {
        const s = get();
        const ctx: BadgeContext = s;
        const newly: Record<string, number> = {};
        for (const b of BADGES) {
          if (!s.badges[b.id] && b.earned(ctx)) newly[b.id] = Date.now();
        }
        if (Object.keys(newly).length) {
          set({ badges: { ...s.badges, ...newly } });
          Object.keys(newly).forEach((id) => celebrate({ kind: "badge", id }));
        }
      }

      return {
        ...initial,
        awardXp: (amount) => gain(amount),

        saveCode: (exId, code) =>
          set((s) => ({ exercises: { ...s.exercises, [exId]: { ...emptyExercise, ...s.exercises[exId], code } } })),

        recordCheck: ({ exId, lessonId, difficulty, passed, challenge, lessonExerciseIds }) => {
          const s = get();
          const prev = { ...emptyExercise, ...s.exercises[exId] };
          if (!passed) {
            set({ exercises: { ...s.exercises, [exId]: { ...prev, attempts: prev.attempts + 1 } } });
            return 0;
          }
          const firstSolve = !prev.solved;
          const exercises = { ...s.exercises, [exId]: { ...prev, solved: true } };
          const stats = { ...s.stats, checksPassed: s.stats.checksPassed + 1 };
          if (!firstSolve) {
            set({ exercises, stats });
            return 0;
          }
          const table = challenge ? XP.challenge : XP.exercise;
          let amount = prev.usedSolution ? Math.ceil(table[difficulty] / 2) : table[difficulty];
          let completed = s.completed;
          let extraReviews = s.reviews;
          if (lessonId && lessonExerciseIds && !s.completed[lessonId]) {
            const allDone = lessonExerciseIds.every((id) => exercises[id]?.solved);
            if (allDone) {
              completed = { ...s.completed, [lessonId]: Date.now() };
              extraReviews = { ...s.reviews, [lessonId]: { stage: 0, due: addDays(REVIEW_DAYS[0]) } };
              amount += XP.lessonComplete;
              celebrate({ kind: "lesson", lessonId });
            }
          }
          gain(amount, { exercises, stats, completed, reviews: extraReviews });
          return amount;
        },

        unlockHint: (exId) =>
          set((s) => {
            const prev = { ...emptyExercise, ...s.exercises[exId] };
            return { exercises: { ...s.exercises, [exId]: { ...prev, hints: Math.min(2, prev.hints + 1) } } };
          }),

        showSolution: (exId) =>
          set((s) => {
            const prev = { ...emptyExercise, ...s.exercises[exId] };
            return {
              exercises: {
                ...s.exercises,
                [exId]: { ...prev, solutionShown: true, usedSolution: prev.usedSolution || !prev.solved },
              },
            };
          }),

        answerQuiz: (lessonId, index, choice, correct, total) => {
          const s = get();
          const q: QuizProgress = s.quizzes[lessonId] ?? {
            answers: Array(total).fill(null),
            right: Array(total).fill(false),
            rewarded: [],
          };
          const answers = q.answers.slice();
          answers[index] = choice;
          const right = q.right.slice();
          right[index] = correct;
          const reward = correct && !q.rewarded.includes(index);
          const finished = answers.every((a) => a !== null);
          const perfectNow = finished && right.every(Boolean) && !q.perfect;
          const quizzes = {
            ...s.quizzes,
            [lessonId]: {
              answers,
              right,
              rewarded: reward ? [...q.rewarded, index] : q.rewarded,
              perfect: q.perfect || perfectNow,
            },
          };
          const stats = perfectNow ? { ...s.stats, perfectQuizzes: s.stats.perfectQuizzes + 1 } : s.stats;
          if (reward) {
            gain(XP.quizCorrect, { quizzes, stats });
            return XP.quizCorrect;
          }
          set({ quizzes, stats });
          checkBadges();
          return 0;
        },

        resetQuiz: (lessonId) =>
          set((s) => {
            const q = s.quizzes[lessonId];
            if (!q) return {};
            return {
              quizzes: {
                ...s.quizzes,
                [lessonId]: { ...q, answers: q.answers.map(() => null), right: q.right.map(() => false) },
              },
            };
          }),

        recordPredict: (lessonId, choice, correct) => {
          const s = get();
          const already = s.predicts[lessonId];
          set({ predicts: { ...s.predicts, [lessonId]: { choice, correct } } });
          if (correct && !already) {
            gain(XP.predictCorrect, { stats: { ...get().stats, predictsRight: get().stats.predictsRight + 1 } });
            return XP.predictCorrect;
          }
          return 0;
        },

        recordRun: (editorKey, hadError) => {
          const s = get();
          let errorsFixed = s.stats.errorsFixed;
          if (hadError) editorsWithError.add(editorKey);
          else if (editorsWithError.delete(editorKey)) errorsFixed++;
          set({ stats: { ...s.stats, runs: s.stats.runs + 1, errorsFixed } });
          checkBadges();
        },

        visitLesson: (lessonId) => set({ lastLesson: lessonId }),

        markUnlocksSeen: (ids) =>
          set((s) => {
            const fresh = ids.filter((id) => !s.seenUnlocks.includes(id));
            // Same object back = no update, so nothing re-renders and cloud sync isn't woken.
            return fresh.length ? { seenUnlocks: [...s.seenUnlocks, ...fresh] } : s;
          }),

        saveSnippet: (snip) =>
          set((s) => {
            const others = s.snippets.filter((x) => x.id !== snip.id);
            return { snippets: [snip, ...others].slice(0, 30) };
          }),

        deleteSnippet: (id) => set((s) => ({ snippets: s.snippets.filter((x) => x.id !== id) })),

        recordLessonReview: (lessonId, passed) => {
          const s = get();
          const cur = lessonReview(s, lessonId) ?? { stage: 0, due: dayKey() };
          const stage = passed ? Math.min(REVIEW_MASTERED, cur.stage + 1) : 0;
          const due = stage >= REVIEW_MASTERED ? "" : addDays(REVIEW_DAYS[stage]);
          const reviews = { ...s.reviews, [lessonId]: { stage, due } };
          if (passed) gain(XP.review, { reviews });
          else set({ reviews });
          return { stage, xp: passed ? XP.review : 0 };
        },

        resetAll: () => {
          editorsWithError.clear();
          set({ ...initial });
        },
      };
    },
    {
      name: "pypath-progress",
      version: 1,
      partialize: (s) => {
        const data: Partial<ProgressState> = {};
        for (const k of Object.keys(initial) as (keyof ProgressData)[]) {
          (data as Record<string, unknown>)[k] = s[k];
        }
        return data;
      },
    },
  ),
);

/** Current streak, but 0 if the last active day was before yesterday. */
export function liveStreak(streak: ProgressData["streak"]) {
  if (!streak.lastDay) return 0;
  return daysBetween(streak.lastDay, dayKey()) <= 1 ? streak.count : 0;
}
