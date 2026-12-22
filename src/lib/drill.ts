import { PATTERNS, PROBLEM_PATTERN, type PatternId } from "@/data/dsa/patterns";

/** One drill question: a problem, and four patterns to pick from (one of them right). */
export interface DrillQuestion {
  id: string;
  answer: PatternId;
  choices: PatternId[];
}

const BY_PATTERN = new Map<PatternId, string[]>();
for (const [id, p] of Object.entries(PROBLEM_PATTERN)) {
  const list = BY_PATTERN.get(p) ?? [];
  list.push(id);
  BY_PATTERN.set(p, list);
}
const ALL_PATTERNS = [...BY_PATTERN.keys()];

function pick<T>(list: readonly T[], rand: () => number): T {
  return list[Math.floor(rand() * list.length)];
}

function shuffle<T>(list: T[], rand: () => number): T[] {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

/** The right pattern plus three look-alikes, in random order. */
export function choicesFor(answer: PatternId, rand: () => number): PatternId[] {
  const near = shuffle([...PATTERNS[answer].near], rand).slice(0, 3);
  return shuffle([answer, ...near], rand);
}

/**
 * A round of `n` problems. Patterns are picked evenly (so dynamic programming, with the most problems,
 * doesn't take over), and no problem shows up twice.
 */
export function buildRound(n: number, rand: () => number = Math.random): DrillQuestion[] {
  const used = new Set<string>();
  const out: DrillQuestion[] = [];
  let guard = 0;
  while (out.length < n && guard++ < n * 50) {
    const answer = pick(ALL_PATTERNS, rand);
    const free = BY_PATTERN.get(answer)!.filter((id) => !used.has(id));
    if (!free.length) continue;
    const id = pick(free, rand);
    used.add(id);
    out.push({ id, answer, choices: choicesFor(answer, rand) });
  }
  return out;
}

export const DRILL_SIZE = 10;
