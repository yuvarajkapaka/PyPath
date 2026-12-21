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

const isNum = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);

/**
 * Union of two records; `pick` decides when both have the same key. An entry of the wrong kind
 * (`ok` fails) counts as missing, so a damaged entry can neither replace good work nor add a
 * lesson that was never finished.
 */
function mergeRecord<T>(a: unknown, b: unknown, ok: (v: unknown) => v is T, pick: (x: T, y: T) => T): Record<string, T> {
  const out: Record<string, T> = {};
  const A = obj(a);
  const B = obj(b);
  for (const k of new Set([...Object.keys(A), ...Object.keys(B)])) {
    if (k === "__proto__" || k === "constructor" || k === "prototype") continue;
    const x = ok(A[k]) ? A[k] : undefined;
    const y = ok(B[k]) ? B[k] : undefined;
    if (x !== undefined && y !== undefined) out[k] = pick(x, y);
    else if (x !== undefined) out[k] = x;
    else if (y !== undefined) out[k] = y;
  }
  return out;
}

const union = (a: unknown, b: unknown) => [...new Set([...strs(a), ...strs(b)])];

// ---------------------------------------------------------------- Python track ---

export function mergeProgress(local: unknown, remote: unknown): Obj {
  const a = obj(local);
  const b = obj(remote);

  const exercises = mergeRecord(a.exercises, b.exercises, isObj, (x, y) => {
    const base = x.solved && !y.solved ? x : y.solved && !x.solved ? y : num(x.attempts) >= num(y.attempts) ? x : y;
    return {
      ...base,
      attempts: Math.max(num(x.attempts), num(y.attempts)),
      hints: Math.max(num(x.hints), num(y.hints)),
      solved: !!(x.solved || y.solved),
    };
  });

  const right = (q: Obj) => arr(q.right).filter(Boolean).length;
  const quizzes = mergeRecord(a.quizzes, b.quizzes, isObj, (x, y) => {
    const base = right(x) >= right(y) ? x : y;
    return { ...base, rewarded: [...new Set([...nums(x.rewarded), ...nums(y.rewarded)])], perfect: !!(x.perfect || y.perfect) };
  });

  const predicts = mergeRecord(a.predicts, b.predicts, isObj, (x, y) => (x.correct || !y.correct ? x : y));
  const completed = mergeRecord(a.completed, b.completed, isNum, Math.min);
  const badges = mergeRecord(a.badges, b.badges, isNum, Math.min);
  const reviews = mergeRecord(a.reviews, b.reviews, isObj, (x, y) =>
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

  // Newest first, like the store keeps them, so its cap of 30 drops the oldest, not one from the cloud.
  const byId = (list: unknown) => Object.fromEntries(arr(list).filter((s) => isObj(s) && typeof s.id === "string").map((s) => [(s as Obj).id, s]));
  const snippets = Object.values(mergeRecord(byId(a.snippets), byId(b.snippets), isObj, (x, y) => (num(x.updatedAt) >= num(y.updatedAt) ? x : y))).sort(
    (x, y) => num(y.updatedAt) - num(x.updatedAt),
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

// ------------------------------------------------------------- three-way sync ---

/** Equal as JSON, the way the cloud stores it: key order and undefined properties don't matter. */
export function sameJson(a: unknown, b: unknown): boolean {
  const canon = (v: unknown) =>
    JSON.stringify(v, (_k, x) => (isObj(x) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x)) ?? "undefined";
  return canon(a) === canon(b);
}

const BLOCKED = new Set(["__proto__", "constructor", "prototype"]);

/**
 * Sync with a memory of the last save. `base` is the copy this browser last saved to the cloud.
 * For each entry (a lesson, a quiz, a snippet, a problem) and each plain field: if the cloud hasn't
 * changed it since `base`, this browser's version wins, so things removed or undone on purpose
 * (a deleted snippet, a quiz started again, an unstarred problem) stay that way. If only the cloud
 * changed it, the cloud's version wins. If both did, the two-way rules decide, and they never drop
 * work. Without a base (the first save after a page load) this is the two-way merge.
 */
function threeWay(
  merge: (local: unknown, remote: unknown) => Obj,
  records: readonly string[],
  lists: readonly string[],
  local: unknown,
  remote: unknown,
  base: unknown,
): Obj {
  const merged = merge(local, remote);
  if (!isObj(base)) return merged;
  const L = obj(local);
  const R = merge({}, remote); // the cloud copy, checked by the same rules
  const B = merge({}, base);
  const choose = (l: unknown, r: unknown, b: unknown, m: unknown) => (sameJson(r, b) ? l : sameJson(l, b) ? r : m);

  const out: Obj = {};
  for (const f of Object.keys(merged)) {
    const list = lists.includes(f);
    if (!list && !records.includes(f)) {
      // A field this browser lacks (an old save) never replaces a value.
      out[f] = f in L ? choose(L[f], R[f], B[f], merged[f]) : merged[f];
      continue;
    }
    const entries = (v: unknown): Obj => (list ? Object.fromEntries(arr(v).filter(isObj).map((s) => [String(s.id), s])) : obj(v));
    const [l, r, b, m] = [entries(L[f]), entries(R[f]), entries(B[f]), entries(merged[f])];
    const rec: Obj = {};
    for (const k of new Set([...Object.keys(l), ...Object.keys(r), ...Object.keys(b)])) {
      if (BLOCKED.has(k)) continue;
      const v = choose(l[k], r[k], b[k], m[k]);
      if (v !== undefined && v !== null) rec[k] = v;
    }
    out[f] = list ? Object.values(rec).sort((x, y) => num((y as Obj).updatedAt) - num((x as Obj).updatedAt)) : rec;
  }
  return out;
}

const PROGRESS_RECORDS = ["exercises", "quizzes", "predicts", "completed", "badges", "reviews"] as const;

/** Python progress for a sync: three-way when `base` (the last saved copy) is known. */
export const syncProgress = (local: unknown, remote: unknown, base?: unknown) => threeWay(mergeProgress, PROGRESS_RECORDS, ["snippets"], local, remote, base);

/** DSA progress for a sync: three-way when `base` (the last saved copy) is known. */
export const syncDsa = (local: unknown, remote: unknown, base?: unknown) => threeWay(mergeDsa, ["items"], [], local, remote, base);

// ------------------------------------------------------------------- DSA track ---

const STATUS_RANK: Record<string, number> = { solved: 3, revisit: 2, attempted: 1 };

export function mergeDsa(local: unknown, remote: unknown): Obj {
  const a = obj(local);
  const b = obj(remote);

  const items = mergeRecord(a.items, b.items, isObj, (x, y) => {
    const base = (STATUS_RANK[String(x.status)] ?? 0) >= (STATUS_RANK[String(y.status)] ?? 0) ? x : y;
    const seen = new Map<number, Obj>();
    for (const t of [...arr(x.attempts), ...arr(y.attempts)].filter((t): t is Obj => isObj(t) && isNum(t.at))) seen.set(t.at as number, t);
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
