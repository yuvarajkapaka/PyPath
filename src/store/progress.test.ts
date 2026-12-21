import { beforeEach, describe, expect, it, vi } from "vitest";
import { dueReviews, lessonReview, levelInfo, liveStreak, useProgress, XP } from "./progressStore";
import { isReviewDue, useDsa } from "./dsaStore";
import { currentLessonId, isUnlocked, nodeState } from "@/lib/unlock";
import { LESSONS, lessonsInLevel } from "@/content";
import { addDays, dayKey, REVIEW_DAYS, REVIEW_MASTERED } from "@/lib/spaced";

const p = () => useProgress.getState();
const d = () => useDsa.getState();

/** Move the clock to a local date (noon, so time zones can't change the day). */
const goTo = (day: string) => vi.setSystemTime(new Date(`${day}T12:00:00`));

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  goTo("2026-12-21");
  p().resetAll();
  d().resetDsa();
});

describe("XP and levels", () => {
  it("needs 100, then 150, then 200 XP for each level", () => {
    expect(levelInfo(0)).toMatchObject({ level: 1, into: 0, need: 100 });
    expect(levelInfo(99)).toMatchObject({ level: 1, into: 99 });
    expect(levelInfo(100)).toMatchObject({ level: 2, into: 0, need: 150 });
    expect(levelInfo(250)).toMatchObject({ level: 3, into: 0, need: 200 });
  });

  it("gives XP for the first solve only, and half if the solution was shown first", () => {
    const check = (exId: string, passed = true) => p().recordCheck({ exId, difficulty: "medium", passed });
    expect(check("a", false)).toBe(0);
    expect(p().exercises.a).toMatchObject({ attempts: 1, solved: false });
    expect(check("a")).toBe(XP.exercise.medium);
    expect(check("a")).toBe(0);
    p().showSolution("b");
    expect(check("b")).toBe(Math.ceil(XP.exercise.medium / 2));
    // Opening the solution after solving costs nothing.
    p().showSolution("a");
    expect(p().exercises.a.usedSolution).toBe(false);
    expect(p().xp).toBe(XP.exercise.medium + Math.ceil(XP.exercise.medium / 2));
  });

  it("finishes a lesson once all its exercises are solved, and schedules its first review", () => {
    const ids = ["l1-e1", "l1-e2", "l1-e3"];
    for (const exId of ids.slice(0, 2)) p().recordCheck({ exId, lessonId: "l1", difficulty: "easy", passed: true, lessonExerciseIds: ids });
    expect(p().completed.l1).toBeUndefined();
    const xp = p().recordCheck({ exId: "l1-e3", lessonId: "l1", difficulty: "tricky", passed: true, lessonExerciseIds: ids });
    expect(xp).toBe(XP.exercise.tricky + XP.lessonComplete);
    expect(p().completed.l1).toBe(Date.now());
    expect(p().reviews.l1).toEqual({ stage: 0, due: "2026-12-22" });
  });

  it("gives quiz XP once per question, even after starting the quiz again", () => {
    expect(p().answerQuiz("l1", 0, 2, true, 2)).toBe(XP.quizCorrect);
    p().resetQuiz("l1");
    expect(p().answerQuiz("l1", 0, 2, true, 2)).toBe(0);
    expect(p().answerQuiz("l1", 1, 1, true, 2)).toBe(XP.quizCorrect);
    expect(p().quizzes.l1.perfect).toBe(true);
    expect(p().stats.perfectQuizzes).toBe(1);
  });
});

describe("streaks", () => {
  const earn = () => p().awardXp(5);

  it("counts days in a row, starts again after a gap, and remembers the best", () => {
    earn();
    earn(); // same day: still 1
    expect(p().streak).toEqual({ count: 1, best: 1, lastDay: "2026-12-21" });
    goTo("2026-12-22");
    earn();
    goTo("2026-12-23");
    earn();
    expect(p().streak).toMatchObject({ count: 3, best: 3 });
    goTo("2026-12-26");
    earn();
    expect(p().streak).toEqual({ count: 1, best: 3, lastDay: "2026-12-26" });
    expect(p().activeDays).toEqual(["2026-12-21", "2026-12-22", "2026-12-23", "2026-12-26"]);
  });

  it("crosses a month and a year end", () => {
    goTo("2026-12-31");
    earn();
    goTo("2027-01-01");
    earn();
    expect(p().streak.count).toBe(2);
  });

  it("shows 0 once a whole day was missed", () => {
    earn();
    goTo("2026-12-22");
    expect(liveStreak(p().streak)).toBe(1);
    goTo("2026-12-23");
    expect(liveStreak(p().streak)).toBe(0);
  });
});

describe("daily lesson reviews", () => {
  it("moves through 1, 3, 7 and 15 days, then counts as mastered", () => {
    p().recordCheck({ exId: "e", lessonId: "l1", difficulty: "easy", passed: true, lessonExerciseIds: ["e"] });
    let day = "2026-12-21";
    for (let stage = 0; stage < REVIEW_MASTERED; stage++) {
      expect(p().reviews.l1).toEqual({ stage, due: addDays(REVIEW_DAYS[stage], new Date(`${day}T12:00:00`)) });
      day = p().reviews.l1.due;
      goTo(day);
      expect(dueReviews(p())).toEqual(["l1"]);
      expect(p().recordLessonReview("l1", true)).toEqual({ stage: stage + 1, xp: XP.review });
    }
    expect(p().reviews.l1).toEqual({ stage: REVIEW_MASTERED, due: "" });
    goTo("2028-01-01");
    expect(dueReviews(p())).toEqual([]);
  });

  it("brings a missed review back tomorrow, from the start", () => {
    p().recordCheck({ exId: "e", lessonId: "l1", difficulty: "easy", passed: true, lessonExerciseIds: ["e"] });
    goTo("2026-12-22");
    p().recordLessonReview("l1", true);
    goTo("2026-12-25");
    expect(p().recordLessonReview("l1", false)).toEqual({ stage: 0, xp: 0 });
    expect(p().reviews.l1).toEqual({ stage: 0, due: "2026-12-26" });
  });

  it("lists the most overdue first, and handles lessons finished before reviews existed", () => {
    const state = {
      completed: { old: new Date("2026-12-01T09:00:00").getTime(), a: 1, b: 2, done: 3 },
      reviews: { a: { stage: 1, due: "2026-12-20" }, b: { stage: 0, due: "2026-12-25" }, done: { stage: REVIEW_MASTERED, due: "" } },
    };
    expect(lessonReview(state, "old")).toEqual({ stage: 0, due: "2026-12-02" });
    expect(dueReviews(state, "2026-12-21")).toEqual(["old", "a"]);
  });
});

describe("DSA problem reviews", () => {
  const submit = (ok: boolean) => d().recordSubmit("p", { passed: ok ? 3 : 1, total: 3, ok });

  it("marks attempted, then solved, and schedules the first review", () => {
    expect(submit(false)).toEqual({ first: false, reviewedTo: undefined });
    expect(d().items.p).toMatchObject({ status: "attempted", fails: 1 });
    expect(submit(true)).toEqual({ first: true, reviewedTo: undefined });
    expect(d().items.p).toMatchObject({ status: "solved", review: { stage: 0, due: "2026-12-22" } });
    // Solving again before it is due changes nothing.
    expect(submit(true)).toEqual({ first: false, reviewedTo: undefined });
    expect(d().items.p.review).toEqual({ stage: 0, due: "2026-12-22" });
  });

  it("moves on when a due review passes, and starts again when it fails", () => {
    submit(true);
    goTo("2026-12-22");
    expect(isReviewDue(d().items.p)).toBe(true);
    expect(submit(true).reviewedTo).toBe(1);
    expect(d().items.p.review).toEqual({ stage: 1, due: "2026-12-25" });
    goTo("2026-12-25");
    submit(false);
    expect(d().items.p.review).toEqual({ stage: 0, due: "2026-12-26" });
    expect(d().items.p.status).toBe("solved"); // a failed review doesn't un-solve it
  });

  it("reaches mastered after four passed reviews", () => {
    submit(true);
    for (let stage = 1; stage <= REVIEW_MASTERED; stage++) {
      goTo(d().items.p.review!.due);
      expect(submit(true).reviewedTo).toBe(stage);
    }
    expect(d().items.p.review).toEqual({ stage: REVIEW_MASTERED, due: "" });
    expect(isReviewDue(d().items.p, "2030-01-01")).toBe(false);
  });

  it("keeps 'revisit' after a pass, and keeps only the newest 30 attempts", () => {
    submit(true);
    d().setStatus("p", "revisit");
    for (let i = 0; i < 40; i++) submit(i % 2 === 0);
    expect(d().items.p.status).toBe("revisit");
    expect(d().items.p.attempts).toHaveLength(30);
  });

  it("keeps a passed quick test passed and the best score", () => {
    d().recordQuickTest(9, 10);
    d().recordQuickTest(4, 10);
    expect(d().quickTest).toMatchObject({ passed: true, score: 9 });
  });
});

describe("unlocking lessons", () => {
  const first = LESSONS[0].id;
  const second = LESSONS[1].id;
  const done = (ids: string[]) => Object.fromEntries(ids.map((id) => [id, 1]));

  it("opens lessons in order", () => {
    expect(isUnlocked(first, {})).toBe(true);
    expect(isUnlocked(second, {})).toBe(false);
    expect(isUnlocked(second, done([first]))).toBe(true);
    expect(nodeState(first, {})).toBe("current");
    expect(nodeState(second, {})).toBe("locked");
    expect(currentLessonId(done([first]))).toBe(second);
  });

  it("opens the Python for DSA bridge once Level 1 is done", () => {
    const bridge = lessonsInLevel(4)[0].id;
    const level1 = lessonsInLevel(1).map((l) => l.id);
    expect(isUnlocked(bridge, done(level1.slice(0, -1)))).toBe(false);
    expect(isUnlocked(bridge, done(level1))).toBe(true);
  });

  it("keeps a completed lesson open even if an earlier one isn't", () => {
    const later = LESSONS[5].id;
    expect(isUnlocked(later, done([later]))).toBe(true);
  });
});

describe("dates", () => {
  it("writes local days as YYYY-MM-DD and adds days across months", () => {
    expect(dayKey(new Date("2026-03-05T23:30:00"))).toBe("2026-03-05");
    expect(addDays(1, new Date("2026-02-28T12:00:00"))).toBe("2026-03-01");
    expect(addDays(15, new Date("2026-12-20T12:00:00"))).toBe("2027-01-04");
  });
});
