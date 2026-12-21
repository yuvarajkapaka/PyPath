import { describe, expect, it } from "vitest";
import * as M from "./merge";
import { useProgress } from "@/store/progressStore";
import { useDsa } from "@/store/dsaStore";

type Obj = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

// Loosely typed, so the tests can look inside the results.
const mergeProgress = (a: unknown, b: unknown): Obj => M.mergeProgress(a, b);
const mergeDsa = (a: unknown, b: unknown): Obj => M.mergeDsa(a, b);
const syncProgress = (a: unknown, b: unknown, base?: unknown): Obj => M.syncProgress(a, b, base);
const syncDsa = (a: unknown, b: unknown, base?: unknown): Obj => M.syncDsa(a, b, base);

/** A guest's progress after a few days, in the shape the store saves. */
const guest = (): Obj => ({
  exercises: {
    "l1-e1": { attempts: 2, hints: 1, solved: true, code: "print('hi')" },
    "l1-e2": { attempts: 1, hints: 0, solved: false, code: "x =" },
  },
  quizzes: { l1: { answers: [0, 1, null], right: [true, false, false], rewarded: [0], perfect: false } },
  predicts: { l1: { choice: 2, correct: true } },
  completed: { l1: 1765000000000 },
  xp: 140,
  streak: { count: 3, best: 5, lastDay: "2026-12-20" },
  activeDays: ["2026-12-18", "2026-12-19", "2026-12-20"],
  badges: { "first-run": 1764900000000 },
  stats: { runs: 12, errorsFixed: 2, checksPassed: 4, perfectQuizzes: 0, predictsRight: 1 },
  lastLesson: "l1",
  snippets: [{ id: "s1", name: "Loop", code: "for i in range(3): print(i)", updatedAt: 1765000000000 }],
  seenUnlocks: ["l2"],
  reviews: { l1: { stage: 1, due: "2026-12-23" } },
});

const dsaGuest = (): Obj => ({
  items: {
    "two-sum": {
      status: "solved",
      starred: true,
      notes: "hash map of seen values",
      code: "def solve(): ...",
      attempts: [
        { at: 100, passed: 3, total: 10, ok: false },
        { at: 200, passed: 10, total: 10, ok: true },
      ],
      fails: 1,
      hintsShown: 1,
      solvedAt: 200,
      review: { stage: 0, due: "2026-12-22" },
    },
    "max-sub": { status: "attempted", attempts: [{ at: 300, passed: 1, total: 8, ok: false }], fails: 1, hintsShown: 0 },
  },
  quickTest: { passed: true, score: 9, at: 50 },
  lastItem: "max-sub",
  clearedSteps: [1],
});

/** What JSON (localStorage, the cloud row) would keep. */
const roundTrip = (v: unknown) => JSON.parse(JSON.stringify(v));

// ------------------------------------------------------------------ Python track ---

describe("mergeProgress", () => {
  it("keeps everything when the cloud has nothing (first sign-in)", () => {
    for (const remote of [undefined, null, {}, "", 42, [], { exercises: null, completed: undefined }]) {
      expect(mergeProgress(guest(), remote)).toEqual(guest());
    }
  });

  it("takes the cloud copy as is on a new device", () => {
    expect(mergeProgress({}, guest())).toEqual(guest());
    expect(mergeProgress(null, guest())).toEqual(guest());
  });

  it("returns every field the store saves, so nothing is left out of a sync", () => {
    const saved = useProgress.persist.getOptions().partialize!(useProgress.getState());
    const merged = mergeProgress({}, {});
    expect(Object.keys(merged).sort()).toEqual(Object.keys(saved).sort());
    expect(Object.keys(merged.stats as Obj).sort()).toEqual(Object.keys(useProgress.getState().stats).sort());
  });

  it("upgrades a save from an older build without losing anything", () => {
    // Before predicts, snippets, seenUnlocks and reviews existed, and before the predictsRight stat.
    const old = {
      exercises: { "l1-e1": { attempts: 4, hints: 2, solved: true } },
      quizzes: { l1: { answers: [1, 1, 1], right: [true, true, true], rewarded: [0, 1, 2] } },
      completed: { l1: 1764000000000 },
      xp: 1008,
      streak: { count: 1, best: 9, lastDay: "2026-12-01" },
      activeDays: ["2026-12-01"],
      badges: { "first-run": 1763000000000 },
      stats: { runs: 80, errorsFixed: 7, checksPassed: 30, perfectQuizzes: 3 },
      lastLesson: "l1",
    };
    const merged = mergeProgress(old, guest());
    expect(merged.xp).toBe(1008);
    expect(merged.exercises).toMatchObject({ "l1-e1": { solved: true, attempts: 4, hints: 2 }, "l1-e2": { solved: false } });
    expect(merged.completed).toEqual({ l1: 1764000000000 });
    expect(merged.quizzes).toMatchObject({ l1: { right: [true, true, true], rewarded: [0, 1, 2] } });
    expect(merged.streak).toEqual({ count: 3, best: 9, lastDay: "2026-12-20" });
    expect(merged.stats).toEqual({ runs: 80, errorsFixed: 7, checksPassed: 30, perfectQuizzes: 3, predictsRight: 1 });
    expect(merged.badges).toEqual({ "first-run": 1763000000000 });
    expect(merged).toEqual(roundTrip(merged));
  });

  it("solved beats unsolved, whichever side it is on", () => {
    const solved = { exercises: { e: { attempts: 1, hints: 0, solved: true, code: "right" } } };
    const unsolved = { exercises: { e: { attempts: 6, hints: 2, solved: false, code: "wrong" } } };
    for (const [a, b] of [
      [solved, unsolved],
      [unsolved, solved],
    ]) {
      expect(mergeProgress(a, b).exercises).toEqual({ e: { attempts: 6, hints: 2, solved: true, code: "right" } });
    }
  });

  it("keeps lessons and badges from both sides, with the earliest time", () => {
    const a = { completed: { l1: 300, l2: 100 }, badges: { x: 50 } };
    const b = { completed: { l1: 200, l3: 400 }, badges: { x: 60, y: 70 } };
    const merged = mergeProgress(a, b);
    expect(merged.completed).toEqual({ l1: 200, l2: 100, l3: 400 });
    expect(merged.badges).toEqual({ x: 50, y: 70 });
  });

  it("takes the higher XP instead of adding (the same lesson done on two devices counts once)", () => {
    expect(mergeProgress({ xp: 300 }, { xp: 250 }).xp).toBe(300);
    expect(mergeProgress({ xp: 250 }, { xp: 300 }).xp).toBe(300);
  });

  it("keeps the better quiz, every rewarded question and a perfect score", () => {
    const a = { quizzes: { q: { answers: [0, 0, 0], right: [true, false, false], rewarded: [0], perfect: true } } };
    const b = { quizzes: { q: { answers: [0, 1, 2], right: [true, true, false], rewarded: [1], perfect: false } } };
    expect(mergeProgress(a, b).quizzes).toEqual({ q: { answers: [0, 1, 2], right: [true, true, false], rewarded: [0, 1], perfect: true } });
  });

  it("keeps a right Predict answer", () => {
    const wrong = { predicts: { l1: { choice: 0, correct: false } } };
    const right = { predicts: { l1: { choice: 2, correct: true } } };
    expect(mergeProgress(wrong, right).predicts).toEqual(right.predicts);
    expect(mergeProgress(right, wrong).predicts).toEqual(right.predicts);
  });

  it("keeps the further review stage, then the later due date", () => {
    const a = { reviews: { l1: { stage: 2, due: "2026-12-25" }, l2: { stage: 1, due: "2026-12-22" } } };
    const b = { reviews: { l1: { stage: 1, due: "2026-12-30" }, l2: { stage: 1, due: "2026-12-24" } } };
    expect(mergeProgress(a, b).reviews).toEqual({ l1: { stage: 2, due: "2026-12-25" }, l2: { stage: 1, due: "2026-12-24" } });
  });

  it("follows the most recent streak and keeps the best one", () => {
    const a = { streak: { count: 7, best: 7, lastDay: "2026-12-10" } };
    const b = { streak: { count: 2, best: 4, lastDay: "2026-12-20" } };
    expect(mergeProgress(a, b).streak).toEqual({ count: 2, best: 7, lastDay: "2026-12-20" });
    expect(mergeProgress(b, a).streak).toEqual({ count: 2, best: 7, lastDay: "2026-12-20" });
  });

  it("keeps saved code from both devices, the newer edit when both have it", () => {
    const a = { snippets: [{ id: "s1", name: "a", code: "old", updatedAt: 1 }, { id: "s2", name: "b", code: "b", updatedAt: 5 }] };
    const b = { snippets: [{ id: "s1", name: "a", code: "new", updatedAt: 2 }, { id: "s3", name: "c", code: "c", updatedAt: 3 }] };
    const merged = mergeProgress(a, b).snippets as Obj[];
    expect(merged.map((s) => [s.id, s.code]).sort()).toEqual([
      ["s1", "new"],
      ["s2", "b"],
      ["s3", "c"],
    ]);
  });

  it("lists merged snippets newest first, so the store's cap of 30 drops the oldest", () => {
    const mk = (n: number, at: number) => ({ id: `s${n}`, name: `n${n}`, code: "", updatedAt: at });
    const a = { snippets: [mk(1, 10), mk(2, 40)] };
    const b = { snippets: [mk(3, 30), mk(4, 20)] };
    expect((mergeProgress(a, b).snippets as Obj[]).map((s) => s.id)).toEqual(["s2", "s3", "s4", "s1"]);
  });

  it("survives a damaged cloud copy and keeps this browser's work", () => {
    const damaged: unknown[] = [
      { exercises: "x", completed: [1, 2], xp: "999", streak: null, snippets: {}, activeDays: [1, null, "2026-01-01"] },
      { exercises: { "l1-e1": "solved", "l1-e2": 5 }, quizzes: { l1: [] }, reviews: { l1: "soon" }, stats: { runs: "lots" } },
      JSON.parse('{"exercises":{"__proto__":{"solved":true}},"completed":{"__proto__":1,"constructor":2}}'),
      { xp: Infinity, completed: { l1: NaN }, snippets: [null, 3, { id: "s1", updatedAt: "later" }] },
      { completed: { ghost: {} }, exercises: { ghost: 7 }, badges: { fake: "yes" } },
    ];
    for (const remote of damaged) {
      const merged = mergeProgress(guest(), remote);
      expect(merged.exercises).toMatchObject({ "l1-e1": { solved: true, attempts: 2 }, "l1-e2": { attempts: 1 } });
      expect(merged.completed).toEqual({ l1: 1765000000000 });
      expect(merged.xp).toBe(140);
      expect(merged.badges).toEqual({ "first-run": 1764900000000 });
      expect(merged.stats).toEqual(guest().stats);
      expect((merged.snippets as Obj[]).find((s) => s.id === "s1")).toEqual(guest().snippets[0]);
      expect(merged).toEqual(roundTrip(merged));
    }
    expect(({} as Obj).solved).toBeUndefined(); // no prototype pollution
  });
});

// --------------------------------------------------------------------- DSA track ---

describe("mergeDsa", () => {
  it("keeps everything when the cloud has nothing, and takes the cloud on a new device", () => {
    for (const remote of [undefined, null, {}, [], "x"]) expect(mergeDsa(dsaGuest(), remote)).toEqual(dsaGuest());
    expect(mergeDsa({}, dsaGuest())).toEqual(dsaGuest());
  });

  it("returns every field the store syncs", () => {
    const { items, quickTest, lastItem, clearedSteps } = useDsa.getState();
    expect(Object.keys(mergeDsa({}, {})).sort()).toEqual(Object.keys({ items, quickTest, lastItem, clearedSteps }).sort());
  });

  it("solved beats attempted, and the first solve time is kept", () => {
    const a = { items: { p: { status: "attempted", attempts: [], fails: 4, hintsShown: 2 } } };
    const b = { items: { p: { status: "solved", attempts: [], fails: 0, hintsShown: 1, solvedAt: 500 } } };
    for (const [x, y] of [
      [a, b],
      [b, a],
    ]) {
      expect(mergeDsa(x, y).items).toMatchObject({ p: { status: "solved", solvedAt: 500, hintsShown: 2 } });
    }
  });

  it("joins attempts from both devices once each, oldest first, keeping the newest 30", () => {
    const at = (from: number, n: number) => Array.from({ length: n }, (_, i) => ({ at: from + i, passed: 0, total: 1, ok: false }));
    const a = { items: { p: { attempts: at(1, 20), fails: 0, hintsShown: 0 } } };
    const b = { items: { p: { attempts: at(11, 25), fails: 0, hintsShown: 0 } } };
    const times = (mergeDsa(a, b).items as Obj).p.attempts.map((t: Obj) => t.at);
    expect(times).toEqual(Array.from({ length: 30 }, (_, i) => 6 + i));
  });

  it("keeps a star, notes, code and the further review", () => {
    const a = { items: { p: { attempts: [], fails: 0, hintsShown: 0, starred: false, notes: "", review: { stage: 1, due: "2026-12-24" } } } };
    const b = { items: { p: { attempts: [], fails: 0, hintsShown: 0, starred: true, notes: "two pointers", code: "x", review: { stage: 3, due: "2027-01-01" } } } };
    expect((mergeDsa(a, b).items as Obj).p).toMatchObject({ starred: true, notes: "two pointers", code: "x", review: { stage: 3, due: "2027-01-01" } });
  });

  it("keeps a passed quick test, the best score, and every cleared step", () => {
    const a = { quickTest: { passed: true, score: 8, at: 10 }, clearedSteps: [3, 1] };
    const b = { quickTest: { passed: false, score: 9, at: 20 }, clearedSteps: [2, 3] };
    expect(mergeDsa(a, b)).toMatchObject({ quickTest: { passed: true, score: 9, at: 20 }, clearedSteps: [1, 2, 3] });
  });

  it("survives a damaged cloud copy and keeps this browser's work", () => {
    const damaged: unknown[] = [
      { items: [], quickTest: "passed", clearedSteps: "all" },
      { items: { "two-sum": "solved", "max-sub": null, ghost: 3 } },
      { items: { "two-sum": { status: "solved", attempts: [null, 4, { at: "soon" }], review: "now" } } },
      JSON.parse('{"items":{"__proto__":{"status":"solved"}}}'),
    ];
    for (const remote of damaged) {
      const merged = mergeDsa(dsaGuest(), remote);
      const items = merged.items as Obj;
      expect(items["two-sum"]).toMatchObject({ status: "solved", solvedAt: 200, starred: true, notes: "hash map of seen values" });
      expect(items["two-sum"].attempts.map((t: Obj) => t.at)).toEqual([100, 200]);
      expect(items["max-sub"]).toMatchObject({ status: "attempted" });
      expect(items.ghost).toBeUndefined();
      expect(merged.quickTest).toEqual({ passed: true, score: 9, at: 50 });
      expect(merged).toEqual(roundTrip(merged));
    }
  });
});

// ------------------------------------------------- random saves: nothing is lost ---

/** Small seeded generator, so a failure prints a seed that reproduces it. */
function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randomSaves(r: () => number) {
  const int = (n: number) => Math.floor(r() * n);
  const some = <T>(xs: T[]) => xs.filter(() => r() < 0.5);
  const day = () => `2026-12-${String(1 + int(28)).padStart(2, "0")}`;
  const ids = (p: string, n: number) => Array.from({ length: n }, (_, i) => `${p}${i}`);
  const python = (): Obj => ({
    exercises: Object.fromEntries(some(ids("e", 8)).map((id) => [id, { attempts: int(5), hints: int(3), solved: r() < 0.5, code: `c${int(9)}` }])),
    quizzes: Object.fromEntries(
      some(ids("l", 5)).map((id) => {
        const right = [r() < 0.5, r() < 0.5, r() < 0.5];
        return [id, { answers: [0, 1, 2], right, rewarded: some([0, 1, 2]), perfect: r() < 0.2 }];
      }),
    ),
    predicts: Object.fromEntries(some(ids("l", 5)).map((id) => [id, { choice: int(4), correct: r() < 0.5 }])),
    completed: Object.fromEntries(some(ids("l", 5)).map((id) => [id, 1 + int(1000)])),
    xp: int(2000),
    streak: { count: int(10), best: 10 + int(10), lastDay: r() < 0.1 ? null : day() },
    activeDays: [...new Set(Array.from({ length: int(6) }, day))].sort(),
    badges: Object.fromEntries(some(ids("b", 6)).map((id) => [id, 1 + int(1000)])),
    stats: { runs: int(99), errorsFixed: int(9), checksPassed: int(50), perfectQuizzes: int(5), predictsRight: int(5) },
    lastLesson: r() < 0.3 ? null : `l${int(5)}`,
    snippets: some(ids("s", 5)).map((id) => ({ id, name: id, code: `v${int(9)}`, updatedAt: int(100) })),
    seenUnlocks: some(ids("l", 5)),
    reviews: Object.fromEntries(some(ids("l", 5)).map((id) => [id, { stage: int(5), due: day() }])),
  });
  const dsa = (): Obj => ({
    items: Object.fromEntries(
      some(ids("p", 8)).map((id) => {
        const status = [undefined, "attempted", "revisit", "solved"][int(4)];
        const item: Obj = {
          status,
          starred: r() < 0.3,
          notes: r() < 0.3 ? `n${int(9)}` : "",
          attempts: [...new Set(Array.from({ length: int(40) }, () => int(60)))].sort((p, q) => p - q).slice(-30).map((at) => ({ at, passed: 1, total: 2, ok: at % 3 === 0 })), // one attempt per moment, the same on every device
          fails: int(5),
          hintsShown: int(4),
        };
        if (status === "solved" || status === "revisit") item.solvedAt = 1 + int(1000);
        if (r() < 0.5) item.review = { stage: int(5), due: day() };
        return [id, item];
      }),
    ),
    quickTest: r() < 0.3 ? null : { passed: r() < 0.5, score: int(11), at: int(100) },
    lastItem: r() < 0.3 ? null : `p${int(8)}`,
    clearedSteps: some([1, 2, 3, 4]),
  });
  return { python, dsa };
}

const keysOf = (...xs: unknown[]) => new Set(xs.flatMap((x) => Object.keys((x as Obj) ?? {})));
const RANK: Record<string, number> = { solved: 3, revisit: 2, attempted: 1 };

describe("random pairs of saves", () => {
  const runs = Array.from({ length: 1000 }, (_, seed) => seed);

  it.each([0, 1, 2, 3].map((part) => runs.filter((s) => s % 4 === part)))("Python: nothing either side had is lost (part %#)", { timeout: 60_000 }, (...seeds) => {
    for (const seed of seeds) {
      const gen = randomSaves(rng(seed));
      const a = gen.python();
      const b = gen.python();
      const m = mergeProgress(a, b);
      const where = `seed ${seed}`;
      for (const id of keysOf(a.exercises, b.exercises)) {
        const x = a.exercises[id];
        const y = b.exercises[id];
        expect(m.exercises[id].solved, where).toBe(!!(x?.solved || y?.solved));
        expect(m.exercises[id].attempts, where).toBe(Math.max(x?.attempts ?? 0, y?.attempts ?? 0));
      }
      for (const field of ["completed", "badges"] as const) {
        for (const id of keysOf(a[field], b[field])) {
          expect(m[field][id], where).toBe(Math.min(a[field][id] ?? Infinity, b[field][id] ?? Infinity));
        }
      }
      for (const id of keysOf(a.quizzes, b.quizzes)) {
        const right = (q?: Obj) => (q ? q.right.filter(Boolean).length : 0);
        expect(right(m.quizzes[id]), where).toBe(Math.max(right(a.quizzes[id]), right(b.quizzes[id])));
        expect(new Set(m.quizzes[id].rewarded), where).toEqual(new Set([...(a.quizzes[id]?.rewarded ?? []), ...(b.quizzes[id]?.rewarded ?? [])]));
      }
      for (const id of keysOf(a.predicts, b.predicts)) {
        expect(m.predicts[id].correct, where).toBe(!!(a.predicts[id]?.correct || b.predicts[id]?.correct));
      }
      for (const id of keysOf(a.reviews, b.reviews)) {
        expect(m.reviews[id].stage, where).toBe(Math.max(a.reviews[id]?.stage ?? -1, b.reviews[id]?.stage ?? -1));
      }
      expect(m.xp, where).toBe(Math.max(a.xp, b.xp));
      expect(m.streak.best, where).toBeGreaterThanOrEqual(Math.max(a.streak.best, b.streak.best));
      for (const k of Object.keys(a.stats)) expect(m.stats[k], where).toBe(Math.max(a.stats[k], b.stats[k]));
      expect(new Set(m.snippets.map((s: Obj) => s.id)), where).toEqual(new Set([...a.snippets, ...b.snippets].map((s: Obj) => s.id)));
      expect(new Set(m.activeDays), where).toEqual(new Set([...a.activeDays, ...b.activeDays]));
      expect(new Set(m.seenUnlocks), where).toEqual(new Set([...a.seenUnlocks, ...b.seenUnlocks]));

      // Sync merges again on every save: merging the result with either side again changes nothing.
      expect(mergeProgress(m, a), where).toEqual(m);
      expect(mergeProgress(m, b), where).toEqual(m);
      // Which device signs in first doesn't change what is kept.
      const n = mergeProgress(b, a);
      expect(Object.keys(n.completed).sort(), where).toEqual(Object.keys(m.completed).sort());
      expect(n.xp, where).toBe(m.xp);
      expect(m, where).toEqual(roundTrip(m));
    }
  });

  it.each([0, 1, 2, 3].map((part) => runs.filter((s) => s % 4 === part)))("DSA: nothing either side had is lost (part %#)", { timeout: 60_000 }, (...seeds) => {
    for (const seed of seeds) {
      const gen = randomSaves(rng(seed));
      const a = gen.dsa();
      const b = gen.dsa();
      const m = mergeDsa(a, b);
      const where = `seed ${seed}`;
      for (const id of keysOf(a.items, b.items)) {
        const x = a.items[id];
        const y = b.items[id];
        const got = m.items[id];
        expect(RANK[got.status] ?? 0, where).toBe(Math.max(RANK[x?.status] ?? 0, RANK[y?.status] ?? 0));
        const solvedAt = Math.min(x?.solvedAt ?? Infinity, y?.solvedAt ?? Infinity);
        if (Number.isFinite(solvedAt)) expect(got.solvedAt, where).toBe(solvedAt);
        expect(!!got.starred, where).toBe(!!(x?.starred || y?.starred));
        expect(got.hintsShown, where).toBe(Math.max(x?.hintsShown ?? 0, y?.hintsShown ?? 0));
        const times = [...new Set([...(x?.attempts ?? []), ...(y?.attempts ?? [])].map((t: Obj) => t.at))].sort((p, q) => p - q).slice(-30);
        expect(got.attempts.map((t: Obj) => t.at), where).toEqual(times);
        if (x?.review || y?.review) expect(got.review.stage, where).toBe(Math.max(x?.review?.stage ?? -1, y?.review?.stage ?? -1));
      }
      expect(m.quickTest?.passed ?? false, where).toBe(!!(a.quickTest?.passed || b.quickTest?.passed));
      expect(new Set(m.clearedSteps), where).toEqual(new Set([...a.clearedSteps, ...b.clearedSteps]));
      expect(mergeDsa(m, a), where).toEqual(m);
      expect(mergeDsa(m, b), where).toEqual(m);
      expect(m, where).toEqual(roundTrip(m));
    }
  });
});

// ------------------------------------------------------------- three-way sync ---

describe("syncProgress / syncDsa (three-way, against the last save)", () => {
  it("is the plain merge when the last save isn't known", () => {
    const gen = randomSaves(rng(7));
    const [a, b] = [gen.python(), gen.python()];
    expect(syncProgress(a, b)).toEqual(mergeProgress(a, b));
    const [x, y] = [gen.dsa(), gen.dsa()];
    expect(syncDsa(x, y, undefined)).toEqual(mergeDsa(x, y));
  });

  it("follows this browser where the cloud hasn't changed since the last save", () => {
    const base = guest();
    const local = guest();
    local.snippets = [];
    local.quizzes.l1 = { ...local.quizzes.l1, answers: [null, null, null], right: [false, false, false] };
    expect(syncProgress(local, roundTrip(base), roundTrip(base))).toEqual(local);

    const dBase = dsaGuest();
    const dLocal = dsaGuest();
    Object.assign(dLocal.items["two-sum"], { starred: false, notes: "", status: "revisit" });
    expect(syncDsa(dLocal, roundTrip(dBase), roundTrip(dBase))).toEqual(dLocal);
  });

  it("follows the cloud where only the cloud changed", () => {
    const base = guest();
    const remote = guest();
    remote.snippets = [];
    remote.completed.l2 = 5;
    expect(syncProgress(guest(), remote, roundTrip(base))).toEqual(mergeProgress({}, remote));
  });

  it("keeps a damaged cloud entry out even when the cloud 'changed' it", () => {
    const remote: Obj = guest();
    remote.exercises["l1-e2"] = "junk";
    remote.completed.ghost = {};
    const merged = syncProgress(guest(), remote, roundTrip(guest()));
    expect(merged.exercises["l1-e2"]).toBeUndefined(); // this browser didn't touch it, so the cloud's removal wins
    expect(merged.completed).toEqual({ l1: 1765000000000 });
    expect(merged.exercises["l1-e1"]).toMatchObject({ solved: true });
  });

  it.each([0, 1, 2, 3].map((part) => Array.from({ length: 250 }, (_, i) => i * 4 + part)))(
    "two devices from the same save: progress from both is kept, removals made on purpose stick (part %#)",
    { timeout: 60_000 },
    (...seeds) => {
      for (const seed of seeds) {
        const r = rng(10_000 + seed);
        const gen = randomSaves(r);
        const base = gen.python();
        const dBase = gen.dsa();
        /** One device's session: it only adds progress, but may delete or edit snippets and toggle stars. */
        const session = () => {
          const p = roundTrip(base) as Obj;
          const d = roundTrip(dBase) as Obj;
          const deleted = new Set<string>();
          const edited = new Set<string>();
          for (const id of ["e0", "e3", "e6", "e7"]) if (r() < 0.4) p.exercises[id] = { ...p.exercises[id], attempts: 1, hints: 0, solved: true };
          for (const id of ["l0", "l4"]) if (r() < 0.4) p.completed[id] ??= 2000 + Math.floor(r() * 100);
          p.xp += Math.floor(r() * 3) * 10;
          p.snippets = p.snippets.filter((s: Obj) => {
            if (r() < 0.3) return !deleted.add(s.id);
            if (r() < 0.2) {
              edited.add(s.id);
              s.updatedAt += 1 + Math.floor(r() * 50);
            }
            return true;
          });
          if (r() < 0.4) p.snippets.unshift({ id: `new${seed}-${Math.floor(r() * 1e6)}`, name: "n", code: "", updatedAt: 500 });
          const toggled = new Set<string>();
          for (const id of Object.keys(d.items)) if (r() < 0.3) (d.items[id].starred = !d.items[id].starred), toggled.add(id);
          return { p, d, deleted, edited, toggled };
        };
        const L = session();
        const R = session();
        const where = `seed ${10_000 + seed}`;
        const res = syncProgress(L.p, R.p, roundTrip(base));

        for (const id of keysOf(L.p.exercises, R.p.exercises)) {
          expect(res.exercises[id]?.solved, where).toBe(!!(L.p.exercises[id]?.solved || R.p.exercises[id]?.solved));
        }
        expect(Object.keys(res.completed).sort(), where).toEqual([...keysOf(L.p.completed, R.p.completed)].sort());
        expect(res.xp, where).toBe(Math.max(L.p.xp, R.p.xp));

        const ids = new Set(res.snippets.map((s: Obj) => s.id));
        for (const s of base.snippets as Obj[]) {
          const gone = (L.deleted.has(s.id) && !R.edited.has(s.id)) || (R.deleted.has(s.id) && !L.edited.has(s.id));
          expect(ids.has(s.id), `${where} snippet ${s.id}`).toBe(!gone);
        }
        for (const s of [...L.p.snippets, ...R.p.snippets] as Obj[]) if (!base.snippets.some((b: Obj) => b.id === s.id)) expect(ids.has(s.id), where).toBe(true);

        const dRes = syncDsa(L.d, R.d, roundTrip(dBase));
        for (const id of Object.keys(dBase.items)) {
          const was = !!dBase.items[id].starred;
          const want = L.toggled.has(id) && R.toggled.has(id) ? !was : L.toggled.has(id) || R.toggled.has(id) ? !was : was;
          expect(!!dRes.items[id].starred, `${where} star ${id}`).toBe(want);
        }
        expect(res, where).toEqual(roundTrip(res));
      }
    },
  );
});
