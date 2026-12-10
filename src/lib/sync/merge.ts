/**
 * Merging two copies of a learner's progress (this browser and the cloud), e.g. a guest who
 * signs in, or someone who used two devices. Rules favour never losing work: solved beats
 * unsolved, unions over lists, the higher of two counters. Cloud data is treated as untrusted
 * input: anything with the wrong shape is ignored rather than allowed to crash the app.
 */

type Obj = Record<string, unknown>;

const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const obj = (v: unknown): Obj => (isObj(v) ? v : {});
const num = (v: unknown, d = 0) => (typeof v === "number" && Number.isFinite(v) ? v : d);
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const strs = (v: unknown) => arr(v).filter((x): x is string => typeof x === "string");
const nums = (v: unknown) => arr(v).filter((x): x is number => typeof x === "number" && Number.isFinite(x));

/** Union of two records; `pick` decides when both have the same key. */
function mergeRecord<T>(a: unknown, b: unknown, pick: (x: T, y: T) => T): Record<string, T> {
  const out: Record<string, T> = {};
  const A = obj(a);
  const B = obj(b);
  for (const k of new Set([...Object.keys(A), ...Object.keys(B)])) {
    if (k === "__proto__" || k === "constructor" || k === "prototype") continue;
    const x = A[k] as T | undefined;
    const y = B[k] as T | undefined;
    if (x === undefined || x === null) {
      if (isObj(y) || typeof y === "number") out[k] = y as T;
    } else if (y === undefined || y === null) {
      if (isObj(x) || typeof x === "number") out[k] = x;
    } else out[k] = pick(x, y);
  }
  return out;
}

const union = (a: unknown, b: unknown) => [...new Set([...strs(a), ...strs(b)])];
const minTime = (x: number, y: number) => Math.min(num(x, Infinity), num(y, Infinity));

// ---------------------------------------------------------------- Python track ---

export function mergeProgress(local: unknown, remote: unknown): Obj {
  const a = obj(local);
  const b = obj(remote);

  const exercises = mergeRecord<Obj>(a.exercises, b.exercises, (x, y) => {
    const base = x.solved && !y.solved ? x : y.solved && !x.solved ? y : num(x.attempts) >= num(y.attempts) ? x : y;
    return {
      ...base,
      attempts: Math.max(num(x.attempts), num(y.attempts)),
      hints: Math.max(num(x.hints), num(y.hints)),
      solved: !!(x.solved || y.solved),
    };
  });

  const right = (q: Obj) => arr(q.right).filter(Boolean).length;
  const quizzes = mergeRecord<Obj>(a.quizzes, b.quizzes, (x, y) => {
    const base = right(x) >= right(y) ? x : y;
    return { ...base, rewarded: [...new Set([...nums(x.rewarded), ...nums(y.rewarded)])], perfect: !!(x.perfect || y.perfect) };
  });

  const predicts = mergeRecord<Obj>(a.predicts, b.predicts, (x, y) => (x.correct || !y.correct ? x : y));
  const completed = mergeRecord<number>(a.completed, b.completed, minTime);
  const badges = mergeRecord<number>(a.badges, b.badges, minTime);
  const reviews = mergeRecord<Obj>(a.reviews, b.reviews, (x, y) =>
    num(x.stage) !== num(y.stage) ? (num(x.stage) > num(y.stage) ? x : y) : String(x.due) >= String(y.due) ? x : y,
  );

  const sa = obj(a.streak);
  const sb = obj(b.streak);
  const later = String(sa.lastDay ?? "") >= String(sb.lastDay ?? "") ? sa : sb;
  const streak = {
    count: num(later.count),
    best: Math.max(num(sa.best), num(sb.best), num(later.count)),
    lastDay: typeof later.lastDay === "string" ? later.lastDay : null,
  };

  const stA = obj(a.stats);
  const stB = obj(b.stats);
  const stats: Record<string, number> = {};
  for (const k of ["runs", "errorsFixed", "checksPassed", "perfectQuizzes", "predictsRight"]) stats[k] = Math.max(num(stA[k]), num(stB[k]));

  const snippets = Object.values(
    mergeRecord<Obj>(
      Object.fromEntries(arr(a.snippets).filter(isObj).map((s) => [String(s.id), s])),
      Object.fromEntries(arr(b.snippets).filter(isObj).map((s) => [String(s.id), s])),
      (x, y) => (num(x.updatedAt) >= num(y.updatedAt) ? x : y),
    ),
  );

  return {
    exercises,
    quizzes,
    predicts,
    completed,
    // Max, not sum: the same lesson finished on two devices must not count twice.
    xp: Math.max(num(a.xp), num(b.xp)),
    streak,
    activeDays: union(a.activeDays, b.activeDays).sort(),
    badges,
    stats,
    lastLesson: typeof a.lastLesson === "string" ? a.lastLesson : typeof b.lastLesson === "string" ? b.lastLesson : null,
    snippets,
    seenUnlocks: union(a.seenUnlocks, b.seenUnlocks),
    reviews,
  };
}

// ------------------------------------------------------------------- DSA track ---

const STATUS_RANK: Record<string, number> = { solved: 3, revisit: 2, attempted: 1 };

export function mergeDsa(local: unknown, remote: unknown): Obj {
  const a = obj(local);
  const b = obj(remote);

  const items = mergeRecord<Obj>(a.items, b.items, (x, y) => {
    const base = (STATUS_RANK[String(x.status)] ?? 0) >= (STATUS_RANK[String(y.status)] ?? 0) ? x : y;
    const seen = new Map<number, Obj>();
    for (const t of [...arr(x.attempts), ...arr(y.attempts)].filter(isObj)) seen.set(num(t.at), t);
    const attempts = [...seen.values()].sort((p, q) => num(p.at) - num(q.at)).slice(-30);
    const solvedAt = Math.min(num(x.solvedAt, Infinity), num(y.solvedAt, Infinity));
    const rx = obj(x.review);
    const ry = obj(y.review);
    return {
      ...base,
      starred: !!(x.starred || y.starred),
      notes: typeof x.notes === "string" && x.notes ? x.notes : y.notes,
      code: typeof x.code === "string" && x.code ? x.code : y.code,
      attempts,
      hintsShown: Math.max(num(x.hintsShown), num(y.hintsShown)),
      ...(Number.isFinite(solvedAt) ? { solvedAt } : {}),
      ...(x.review || y.review ? { review: num(rx.stage, -1) >= num(ry.stage, -1) && x.review ? rx : ry } : {}),
    };
  });

  const qa = isObj(a.quickTest) ? a.quickTest : null;
  const qb = isObj(b.quickTest) ? b.quickTest : null;
  const quickTest =
    qa || qb
      ? {
          passed: !!(qa?.passed || qb?.passed),
          score: Math.max(num(qa?.score), num(qb?.score)),
          at: Math.max(num(qa?.at), num(qb?.at)),
        }
      : null;

  return {
    items,
    quickTest,
    lastItem: typeof a.lastItem === "string" ? a.lastItem : typeof b.lastItem === "string" ? b.lastItem : null,
    clearedSteps: [...new Set([...nums(a.clearedSteps), ...nums(b.clearedSteps)])].sort((p, q) => p - q),
  };
}
