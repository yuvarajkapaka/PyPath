import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";
import { flushSync, replaceCloudCopy, startSync, stopSync, useSync } from "./cloudSync";
import { useProgress } from "@/store/progressStore";
import { useDsa } from "@/store/dsaStore";

type Obj = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

/** Postgres jsonb keeps no key order: it sorts keys by length, then by bytes. */
function asJsonb(v: unknown): unknown {
  if (Array.isArray(v)) return v.map(asJsonb);
  if (v && typeof v === "object") {
    const keys = Object.keys(v).sort((a, b) => a.length - b.length || (a < b ? -1 : a > b ? 1 : 0));
    return Object.fromEntries(keys.map((k) => [k, asJsonb((v as Obj)[k])]));
  }
  return v;
}
const stored = (v: unknown) => asJsonb(JSON.parse(JSON.stringify(v)));

/** The progress table, as the sync code uses it: select one row, upsert one row. */
function fakeCloud() {
  const rows = new Map<string, { python: Obj; dsa: Obj }>();
  const cloud = {
    rows,
    offline: false,
    failUpserts: 0,
    reads: 0,
    writes: 0,
    /** Another device saving its copy. */
    edit(uid: string, change: (row: { python: Obj; dsa: Obj }) => void) {
      const row = JSON.parse(JSON.stringify(rows.get(uid)));
      change(row);
      rows.set(uid, stored(row) as { python: Obj; dsa: Obj });
    },
    client: {
      from: () => ({
        select: () => ({
          eq: (_col: string, uid: string) => ({
            maybeSingle: async () => {
              cloud.reads++;
              if (cloud.offline) return { data: null, error: { message: "Failed to fetch" } };
              const row = rows.get(uid);
              return { data: row ? stored(row) : null, error: null };
            },
          }),
        }),
        upsert: async (row: { user_id: string; python: Obj; dsa: Obj }) => {
          cloud.writes++;
          if (cloud.offline || cloud.failUpserts > 0) {
            cloud.failUpserts = Math.max(0, cloud.failUpserts - 1);
            return { error: { message: "Failed to fetch" } };
          }
          rows.set(row.user_id, stored({ python: row.python, dsa: row.dsa }) as { python: Obj; dsa: Obj });
          return { error: null };
        },
      }),
    } as unknown as SupabaseClient,
  };
  return cloud;
}

const UID = "user-1";
const p = () => useProgress.getState();
const d = () => useDsa.getState();

/** Solve every exercise of a two-exercise lesson. */
function finishLesson(id: string) {
  for (const ex of [`${id}-e1`, `${id}-e2`]) {
    p().recordCheck({ exId: ex, lessonId: id, difficulty: "easy", passed: true, lessonExerciseIds: [`${id}-e1`, `${id}-e2`] });
  }
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date"] });
  vi.setSystemTime(new Date("2026-12-21T10:00:00"));
  p().resetAll();
  d().resetDsa();
});

afterEach(async () => {
  await stopSync();
  vi.useRealTimers();
});

describe("signing in", () => {
  it("uploads a guest's progress when the account is new", async () => {
    const cloud = fakeCloud();
    finishLesson("l1");
    d().recordSubmit("two-sum", { passed: 5, total: 5, ok: true });
    await startSync(cloud.client, UID);
    const row = cloud.rows.get(UID)!;
    expect(Object.keys(row.python.completed)).toEqual(["l1"]);
    expect(row.python.xp).toBe(p().xp);
    expect(row.dsa.items["two-sum"].status).toBe("solved");
    expect(useSync.getState().state).toBe("saved");
  });

  it("keeps both the guest's work and the account's work", async () => {
    const cloud = fakeCloud();
    finishLesson("l1");
    await startSync(cloud.client, UID);
    await stopSync({ clearLocal: true });
    expect(p().completed).toEqual({});

    // Later, as a guest on this browser again, then signing in.
    finishLesson("l2");
    d().toggleStar("two-sum");
    await startSync(cloud.client, UID);
    expect(Object.keys(p().completed).sort()).toEqual(["l1", "l2"]);
    expect(Object.keys(cloud.rows.get(UID)!.python.completed).sort()).toEqual(["l1", "l2"]);
    expect(cloud.rows.get(UID)!.dsa.items["two-sum"].starred).toBe(true);
  });
});

describe("saving while signed in", () => {
  it("brings in what another device saved meanwhile", async () => {
    const cloud = fakeCloud();
    finishLesson("l1");
    await startSync(cloud.client, UID);
    cloud.edit(UID, (row) => {
      row.python.completed.l7 = 1766000000000;
      row.python.xp += 500;
      row.dsa.items["three-sum"] = { status: "solved", attempts: [], fails: 0, hintsShown: 0, solvedAt: 5 };
    });
    finishLesson("l2");
    expect(await flushSync()).toBe(true);
    expect(Object.keys(p().completed).sort()).toEqual(["l1", "l2", "l7"]);
    expect(d().items["three-sum"].status).toBe("solved");
    expect(Object.keys(cloud.rows.get(UID)!.python.completed).sort()).toEqual(["l1", "l2", "l7"]);
  });

  it("keeps unsaved work when the network fails, and saves it once back online", async () => {
    const cloud = fakeCloud();
    await startSync(cloud.client, UID);
    cloud.offline = true;
    finishLesson("l1");
    expect(await flushSync()).toBe(false);
    expect(useSync.getState().state).toBe("error");
    expect(p().completed.l1).toBeTypeOf("number");

    // Signing out now must not wipe the unsaved lesson.
    await stopSync({ clearLocal: true });
    expect(p().completed.l1).toBeTypeOf("number");

    cloud.offline = false;
    await startSync(cloud.client, UID);
    expect(cloud.rows.get(UID)!.python.completed.l1).toBeTypeOf("number");
  });

  it("retries a failed save", async () => {
    const cloud = fakeCloud();
    await startSync(cloud.client, UID);
    cloud.failUpserts = 1;
    finishLesson("l1");
    expect(await flushSync()).toBe(false);
    expect(await flushSync()).toBe(true);
    expect(cloud.rows.get(UID)!.python.completed.l1).toBeTypeOf("number");
  });

  it("doesn't upload when nothing changed", async () => {
    const cloud = fakeCloud();
    finishLesson("l1");
    await startSync(cloud.client, UID);
    const writes = cloud.writes;
    p().markUnlocksSeen([]); // no change
    vi.advanceTimersByTime(5000);
    await flushSync();
    expect(cloud.writes).toBe(writes);
  });
});

describe("changes made on purpose stick", () => {
  async function signedInWithWork() {
    const cloud = fakeCloud();
    finishLesson("l1");
    p().saveSnippet({ id: "snip-a", name: "A", code: "a = 1", updatedAt: 1 });
    p().saveSnippet({ id: "snip-b", name: "B", code: "b = 2", updatedAt: 2 });
    p().answerQuiz("l1", 0, 1, true, 2);
    p().answerQuiz("l1", 1, 0, true, 2);
    d().recordSubmit("two-sum", { passed: 5, total: 5, ok: true });
    d().toggleStar("two-sum");
    d().saveNotes("two-sum", "use a dict");
    await startSync(cloud.client, UID);
    return cloud;
  }

  it("a deleted snippet stays deleted", async () => {
    const cloud = await signedInWithWork();
    p().deleteSnippet("snip-a");
    await flushSync();
    expect(p().snippets.map((s) => s.id)).toEqual(["snip-b"]);
    expect(cloud.rows.get(UID)!.python.snippets.map((s: Obj) => s.id)).toEqual(["snip-b"]);
  });

  it("a quiz started again stays empty", async () => {
    const cloud = await signedInWithWork();
    p().resetQuiz("l1");
    await flushSync();
    expect(p().quizzes.l1.answers).toEqual([null, null]);
    expect(p().quizzes.l1.rewarded).toEqual([0, 1]); // XP isn't given twice
    expect(cloud.rows.get(UID)!.python.quizzes.l1.answers).toEqual([null, null]);
  });

  it("unstarring, clearing notes and marking for revision stick", async () => {
    const cloud = await signedInWithWork();
    d().toggleStar("two-sum");
    d().saveNotes("two-sum", "");
    d().setStatus("two-sum", "revisit");
    await flushSync();
    expect(d().items["two-sum"]).toMatchObject({ starred: false, notes: "", status: "revisit", solvedAt: expect.any(Number) });
    expect(cloud.rows.get(UID)!.dsa.items["two-sum"]).toMatchObject({ starred: false, notes: "", status: "revisit" });
  });

  it("a change on purpose and another device's work both survive the same save", async () => {
    const cloud = await signedInWithWork();
    cloud.edit(UID, (row) => {
      row.python.completed.l7 = 1766000000000;
      row.python.snippets.unshift({ id: "snip-phone", name: "Phone", code: "", updatedAt: 9 });
    });
    p().deleteSnippet("snip-a");
    d().toggleStar("two-sum");
    await flushSync();
    expect(p().snippets.map((s) => s.id).sort()).toEqual(["snip-b", "snip-phone"]);
    expect(p().completed.l7).toBe(1766000000000);
    expect(d().items["two-sum"].starred).toBe(false);
  });

  it("both devices changing the same thing keeps the work (solved wins)", async () => {
    const cloud = await signedInWithWork();
    cloud.edit(UID, (row) => {
      row.dsa.items["max-sub"] = { status: "solved", attempts: [{ at: 7, passed: 3, total: 3, ok: true }], fails: 0, hintsShown: 0, solvedAt: 7 };
    });
    d().recordSubmit("max-sub", { passed: 1, total: 3, ok: false });
    await flushSync();
    expect(d().items["max-sub"]).toMatchObject({ status: "solved", solvedAt: 7 });
    expect(d().items["max-sub"].attempts).toHaveLength(2);
  });

  it("another device's deletion reaches this one when this one didn't touch it", async () => {
    const cloud = await signedInWithWork();
    cloud.edit(UID, (row) => {
      row.python.snippets = row.python.snippets.filter((s: Obj) => s.id !== "snip-b");
    });
    finishLesson("l2");
    await flushSync();
    expect(p().snippets.map((s) => s.id)).toEqual(["snip-a"]);
    expect(p().completed.l2).toBeTypeOf("number");
  });

  it("after a reload (nothing known about the last save) nothing is dropped", async () => {
    const cloud = await signedInWithWork();
    await stopSync(); // like closing the tab: this browser keeps its copy
    p().deleteSnippet("snip-a");
    await startSync(cloud.client, UID);
    // Without knowing what was saved last, the safe choice is to keep the cloud's snippet.
    expect(p().snippets.map((s) => s.id).sort()).toEqual(["snip-a", "snip-b"]);
  });
});

describe("Start over", () => {
  it("replaces the cloud copy instead of merging the old progress back", async () => {
    const cloud = fakeCloud();
    finishLesson("l1");
    await startSync(cloud.client, UID);
    p().resetAll();
    d().resetDsa();
    replaceCloudCopy();
    expect(await flushSync()).toBe(true);
    expect(p().completed).toEqual({});
    expect(cloud.rows.get(UID)!.python.completed).toEqual({});
    expect(cloud.rows.get(UID)!.python.xp).toBe(0);
  });
});
