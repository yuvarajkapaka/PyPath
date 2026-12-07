import { lessonsInLevel } from "@/content";
import type { LessonMeta } from "@/content/types";

// Kept apart from lib/dsa.ts so the Python pages can check the gate without loading the DSA roadmap data.

/** Lessons of the "Python for DSA" bridge level (level 4 on the Python map). */
export const BRIDGE_LESSONS: LessonMeta[] = lessonsInLevel(4);

export interface DsaGate {
  unlocked: boolean;
  viaQuickTest: boolean;
  level1: { done: number; total: number };
  bridge: { done: number; total: number };
}

/** DSA opens after Python Level 1 + the bridge level, or by passing the quick test. */
export function dsaGate(completed: Record<string, number>, quickTestPassed: boolean): DsaGate {
  const l1 = lessonsInLevel(1);
  const level1 = { done: l1.filter((l) => completed[l.id]).length, total: l1.length };
  const bridge = { done: BRIDGE_LESSONS.filter((l) => completed[l.id]).length, total: BRIDGE_LESSONS.length };
  const viaPath = level1.done === level1.total && bridge.done === bridge.total;
  return { unlocked: viaPath || quickTestPassed, viaQuickTest: quickTestPassed && !viaPath, level1, bridge };
}
