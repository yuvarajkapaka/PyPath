import { LESSONS, lessonIndex, lessonsInLevel } from "@/content";

/**
 * Lessons unlock in order: the first is always open, every other one opens
 * when the lesson before it is completed (all 3 exercises solved).
 * Exception: the "Python for DSA" bridge (level 4) sits last on the map but
 * opens as soon as every Level 1 lesson is done.
 */
export function isUnlocked(lessonId: string, completed: Record<string, number>): boolean {
  const i = lessonIndex(lessonId);
  if (i <= 0 || completed[lessonId]) return true;
  if (lessonId === lessonsInLevel(4)[0]?.id) return lessonsInLevel(1).every((l) => completed[l.id]);
  return !!completed[LESSONS[i - 1].id];
}

/** What to do to open a locked lesson, in plain words (Markdown-lite). */
export function unlockRequirement(lessonId: string): string {
  if (lessonId === lessonsInLevel(4)[0]?.id) return "Finish **Level 1: Basics**";
  const i = lessonIndex(lessonId);
  return i > 0 ? `Finish **${LESSONS[i - 1].title}**` : "Finish the lesson before";
}

/** The lesson to work on next: the first unlocked one that isn't completed yet. */
export function currentLessonId(completed: Record<string, number>): string {
  const next = LESSONS.find((l) => !completed[l.id] && isUnlocked(l.id, completed));
  return (next ?? LESSONS[LESSONS.length - 1]).id;
}

export type NodeState = "locked" | "unlocked" | "current" | "completed";

export function nodeState(lessonId: string, completed: Record<string, number>): NodeState {
  if (completed[lessonId]) return "completed";
  if (!isUnlocked(lessonId, completed)) return "locked";
  return currentLessonId(completed) === lessonId ? "current" : "unlocked";
}
