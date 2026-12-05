import { create } from "zustand";
import { persist } from "zustand/middleware";
import { dayKey } from "./progressStore";

/** "not-started" is never stored: an item with no entry (or no status) hasn't been started. */
export type DsaStatus = "not-started" | "attempted" | "solved" | "revisit";

export interface DsaAttempt {
  at: number;
  passed: number;
  total: number;
  ok: boolean;
  /** Failed only because it was too slow. */
  tle?: boolean;
}

export interface DsaItemProgress {
  status?: Exclude<DsaStatus, "not-started">;
  /** "Mark for revision" star: independent of status. */
  starred?: boolean;
  notes?: string;
  code?: string;
  /** Newest last, capped at 30. */
  attempts: DsaAttempt[];
  /** Failed checks since the last pass (unlocks the Approaches tab at 3). */
  fails: number;
  hintsShown: number;
  solvedAt?: number;
  /** Spaced repetition: stage 0–3 → due after 1, 3, 7, 15 days. Stage 4 (no due date) = mastered. */
  review?: { stage: number; due: string };
}

/** What a submission changed, for the celebrations. */
export interface SubmitOutcome {
  /** First time this item was solved. */
  first: boolean;
  /** A due review was passed: the stage it moved to (4 = mastered). */
  reviewedTo?: number;
}

interface DsaData {
  items: Record<string, DsaItemProgress>;
  /** "I already know Python" quick test. */
  quickTest: { passed: boolean; score: number; at: number } | null;
  lastItem: string | null;
  /** Steps whose "Step cleared" moment has been shown. */
  clearedSteps: number[];
}

interface DsaActions {
  toggleStar: (id: string) => void;
  setStatus: (id: string, status: DsaStatus) => void;
  visit: (id: string) => void;
  saveCode: (id: string, code: string) => void;
  saveNotes: (id: string, notes: string) => void;
  /** Reveal the next hint (up to 3). */
  showHint: (id: string) => void;
  /** Record a submission: first solves schedule a review, passing a due review moves it on, failing one restarts it. */
  recordSubmit: (id: string, a: Omit<DsaAttempt, "at">) => SubmitOutcome;
  /** Remember that a step's "cleared" celebration was shown. Returns false if it already was. */
  markStepCleared: (step: number) => boolean;
  /** Concepts: the quiz was passed. Returns true the first time. */
  completeConcept: (id: string) => boolean;
  recordQuickTest: (score: number, total: number) => void;
  resetDsa: () => void;
}

/** Days until the next review, by stage (spaced repetition). */
export const REVIEW_DAYS = [1, 3, 7, 15];

function addDays(days: number, from = new Date()) {
  const d = new Date(from);
  d.setDate(d.getDate() + days);
  return dayKey(d);
}

/** Stage reached after the last review interval. */
export const REVIEW_MASTERED = REVIEW_DAYS.length;

/** Whether a review is due on `today` (a dayKey). */
export function isReviewDue(p: DsaItemProgress | undefined, today = dayKey()): boolean {
  const r = p?.review;
  return !!r && r.stage < REVIEW_MASTERED && !!r.due && r.due <= today;
}

/** Correct answers needed in the 10-question quick test. */
export const QUICK_TEST_PASS = 8;

const empty = (): DsaItemProgress => ({ attempts: [], fails: 0, hintsShown: 0 });

const initial: DsaData = { items: {}, quickTest: null, lastItem: null, clearedSteps: [] };

export const useDsa = create<DsaData & DsaActions>()(
  persist(
    (set, get) => ({
      ...initial,
      toggleStar: (id) =>
        set((s) => {
          const cur = s.items[id] ?? empty();
          return { items: { ...s.items, [id]: { ...cur, starred: !cur.starred } } };
        }),
      setStatus: (id, status) =>
        set((s) => {
          const cur = s.items[id] ?? empty();
          return {
            items: {
              ...s.items,
              [id]: { ...cur, status: status === "not-started" ? undefined : status },
            },
          };
        }),
      visit: (id) => set({ lastItem: id }),
      saveCode: (id, code) =>
        set((s) => {
          const cur = s.items[id] ?? empty();
          return { items: { ...s.items, [id]: { ...cur, code } } };
        }),
      saveNotes: (id, notes) =>
        set((s) => {
          const cur = s.items[id] ?? empty();
          return { items: { ...s.items, [id]: { ...cur, notes } } };
        }),
      showHint: (id) =>
        set((s) => {
          const cur = s.items[id] ?? empty();
          return { items: { ...s.items, [id]: { ...cur, hintsShown: Math.min(3, cur.hintsShown + 1) } } };
        }),
      recordSubmit: (id, a) => {
        const cur = get().items[id] ?? empty();
        const first = a.ok && !cur.solvedAt;
        const attempts = [...cur.attempts, { ...a, at: Date.now() }].slice(-30);
        let review = cur.review;
        let reviewedTo: number | undefined;
        if (first) {
          review = { stage: 0, due: addDays(REVIEW_DAYS[0]) };
        } else if (isReviewDue(cur)) {
          if (a.ok) {
            reviewedTo = cur.review!.stage + 1;
            review = reviewedTo >= REVIEW_MASTERED ? { stage: REVIEW_MASTERED, due: "" } : { stage: reviewedTo, due: addDays(REVIEW_DAYS[reviewedTo]) };
          } else {
            review = { stage: 0, due: addDays(REVIEW_DAYS[0]) }; // forgot it: start the intervals again
          }
        }
        const next: DsaItemProgress = {
          ...cur,
          attempts,
          fails: a.ok ? cur.fails : cur.fails + 1,
          status: a.ok ? (cur.status === "revisit" ? "revisit" : "solved") : cur.solvedAt ? cur.status : "attempted",
          solvedAt: cur.solvedAt ?? (a.ok ? Date.now() : undefined),
          review,
        };
        set((s) => ({ items: { ...s.items, [id]: next } }));
        return { first, reviewedTo };
      },
      markStepCleared: (step) => {
        if (get().clearedSteps.includes(step)) return false;
        set((s) => ({ clearedSteps: [...s.clearedSteps, step] }));
        return true;
      },
      completeConcept: (id) => {
        const cur = get().items[id] ?? empty();
        if (cur.solvedAt) return false;
        set((s) => ({ items: { ...s.items, [id]: { ...cur, status: "solved", solvedAt: Date.now() } } }));
        return true;
      },
      recordQuickTest: (score, total) =>
        set((s) => ({
          quickTest: {
            passed: (s.quickTest?.passed ?? false) || (score >= QUICK_TEST_PASS && total >= 10),
            score: Math.max(score, s.quickTest?.score ?? 0),
            at: Date.now(),
          },
        })),
      resetDsa: () => set(initial),
    }),
    { name: "pypath-dsa", version: 1 },
  ),
);

export function statusOf(p: DsaItemProgress | undefined): DsaStatus {
  return p?.status ?? "not-started";
}
