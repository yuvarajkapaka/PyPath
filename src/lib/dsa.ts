import { DSA_ITEMS, DSA_STEPS, type DsaItem, type DsaStepData } from "@/data/dsa";
import { isReviewDue, statusOf, useDsa, type DsaItemProgress, REVIEW_MASTERED } from "@/store/dsaStore";
import { dayKey } from "@/store/progressStore";
import { celebrate } from "@/store/celebrationStore";

export { BRIDGE_LESSONS, dsaGate, type DsaGate } from "./dsaGate";

/** Items that count towards progress: everything except the optional C++/Java items. */
export const counted = (it: DsaItem) => !it.optional;

export interface StepProgress {
  solved: number;
  total: number;
  attempted: number;
  progress: number;
  done: boolean;
}

export function stepProgress(step: DsaStepData | number, items: Record<string, DsaItemProgress>): StepProgress {
  const n = typeof step === "number" ? step : step.n;
  const list = DSA_ITEMS.filter((it) => it.step === n && counted(it));
  const solved = list.filter((it) => statusOf(items[it.id]) === "solved").length;
  const attempted = list.filter((it) => statusOf(items[it.id]) !== "not-started").length;
  return { solved, total: list.length, attempted, progress: list.length ? solved / list.length : 0, done: list.length > 0 && solved === list.length };
}

/** The station the train waits at: the first step (with items) that isn't fully solved. */
export function currentStep(items: Record<string, DsaItemProgress>): DsaStepData {
  return DSA_STEPS.find((s) => !stepProgress(s, items).done && stepProgress(s, items).total > 0) ?? DSA_STEPS[DSA_STEPS.length - 1];
}

/** The next item to work on: the first counted, unsolved item in the current step. */
export function nextItem(items: Record<string, DsaItemProgress>): DsaItem | undefined {
  const step = currentStep(items);
  return DSA_ITEMS.find((it) => it.step === step.n && counted(it) && statusOf(items[it.id]) !== "solved");
}

export function totals(items: Record<string, DsaItemProgress>) {
  const list = DSA_ITEMS.filter(counted);
  return { solved: list.filter((it) => statusOf(items[it.id]) === "solved").length, total: list.length };
}

/** Case-insensitive search across every step: title matches first, then topic/step matches. */
export function searchItems(query: string, limit = 8): DsaItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const words = q.split(/\s+/);
  const scored: { it: DsaItem; score: number }[] = [];
  for (const it of DSA_ITEMS) {
    const title = it.title.toLowerCase();
    const hay = `${title} ${it.topic.toLowerCase()} ${DSA_STEPS[it.step - 1].title.toLowerCase()}`;
    if (!words.every((w) => hay.includes(w))) continue;
    const score = title.startsWith(q) ? 0 : title.includes(q) ? 1 : words.every((w) => title.includes(w)) ? 2 : 3;
    scored.push({ it, score });
  }
  return scored.sort((a, b) => a.score - b.score || a.it.index - b.it.index).slice(0, limit).map((s) => s.it);
}

/** XP for a first solve, shared with the Python track's XP, streak and badges. */
export const DSA_XP = { Easy: 20, Medium: 30, Hard: 45, unrated: 20, concept: 10, quickTest: 25 } as const;

export function xpFor(item: Pick<DsaItem, "kind" | "difficulty">): number {
  if (item.kind === "concept") return DSA_XP.concept;
  return item.difficulty ? DSA_XP[item.difficulty] : DSA_XP.unrated;
}

/** Problems whose spaced-repetition review is due today or earlier, most overdue first. */
export function reviewQueue(items: Record<string, DsaItemProgress>, today = dayKey()): DsaItem[] {
  return DSA_ITEMS.filter((it) => isReviewDue(items[it.id], today)).sort((a, b) => items[a.id].review!.due.localeCompare(items[b.id].review!.due) || a.index - b.index);
}

/** Review counts: waiting for a later day, and fully mastered. */
export function reviewCounts(items: Record<string, DsaItemProgress>, today = dayKey()) {
  let later = 0;
  let mastered = 0;
  for (const p of Object.values(items)) {
    if (!p.review) continue;
    if (p.review.stage >= REVIEW_MASTERED) mastered++;
    else if (p.review.due > today) later++;
  }
  return { later, mastered };
}

/** After a first solve: celebrate once when the item's step becomes fully solved. */
export function celebrateStepIfCleared(step: number) {
  const s = useDsa.getState();
  if (stepProgress(step, s.items).done && s.markStepCleared(step)) celebrate({ kind: "dsaStep", step });
}
