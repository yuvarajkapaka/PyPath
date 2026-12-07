/**
 * The curriculum as the app sees it: titles, map info and order (from the generated catalog.ts),
 * plus `loadLesson` for a lesson's full content. To add a lesson, edit lessons.ts: the catalog
 * is regenerated before every dev and build.
 */
import { useEffect, useState } from "react";
import type { Lesson, LessonMeta, LevelId, LevelInfo } from "./types.ts";
import { LESSON_META, LESSON_LOADERS } from "./catalog.ts";
import { LEVELS } from "./levels.ts";

export { LEVELS };

/** Every lesson, in learning order. */
export const LESSONS: LessonMeta[] = LESSON_META;

export const PROJECT_IDS = LESSONS.filter((l) => l.kind === "project").map((l) => l.id);

export function lessonsInLevel(level: LevelId): LessonMeta[] {
  return LESSONS.filter((l) => l.level === level);
}

export function getLesson(id: string | undefined): LessonMeta | undefined {
  return LESSONS.find((l) => l.id === id);
}

export function lessonIndex(id: string): number {
  return LESSONS.findIndex((l) => l.id === id);
}

export function nextLesson(id: string): LessonMeta | undefined {
  const i = lessonIndex(id);
  return i >= 0 ? LESSONS[i + 1] : undefined;
}

export function prevLesson(id: string): LessonMeta | undefined {
  const i = lessonIndex(id);
  return i > 0 ? LESSONS[i - 1] : undefined;
}

export function levelInfo(id: LevelId): LevelInfo {
  return LEVELS.find((l) => l.id === id)!;
}

// ---------- full content, loaded on demand ----------

const loaded = new Map<string, Lesson>();
const pending = new Map<string, Promise<Lesson>>();

/** A lesson's full content. All lessons share one chunk, so the first call fetches them all. */
export function loadLesson(id: string): Promise<Lesson> {
  const done = loaded.get(id);
  if (done) return Promise.resolve(done);
  let p = pending.get(id);
  if (!p) {
    const load = LESSON_LOADERS[id];
    if (!load) return Promise.reject(new Error(`Unknown lesson "${id}"`));
    p = load().then(
      (m) => {
        loaded.set(id, m.default);
        pending.delete(id);
        return m.default;
      },
      (err) => {
        pending.delete(id); // let a later visit try again
        throw err;
      },
    );
    pending.set(id, p);
  }
  return p;
}

/** Fetch the lesson content in the background, so opening a lesson from the map is instant. */
export function preloadLessons() {
  LESSONS.forEach((l) => loadLesson(l.id).catch(() => {}));
}

/**
 * A lesson's full content, or undefined while it loads. A failed load is thrown during render,
 * so the page's error boundary shows the friendly "couldn't load" card with a retry button.
 */
export function useLessonContent(id: string): Lesson | undefined {
  const [state, setState] = useState<{ id: string; lesson?: Lesson; error?: unknown }>(() => ({ id, lesson: loaded.get(id) }));
  const current = state.id === id ? state : { id, lesson: loaded.get(id) };

  useEffect(() => {
    if (loaded.has(id)) {
      setState((s) => (s.id === id && s.lesson ? s : { id, lesson: loaded.get(id) }));
      return;
    }
    let live = true;
    loadLesson(id).then(
      (lesson) => live && setState({ id, lesson }),
      (error) => live && setState({ id, error }),
    );
    return () => {
      live = false;
    };
  }, [id]);

  if (current.error) throw current.error;
  return current.lesson;
}
