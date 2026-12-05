import { create } from "zustand";

export type Celebration =
  | { kind: "xp"; amount: number }
  | { kind: "level"; level: number }
  | { kind: "badge"; id: string }
  | { kind: "streak"; count: number }
  | { kind: "lesson"; lessonId: string }
  | { kind: "dsaStep"; step: number }
  | { kind: "review"; itemId: string; stage: number };

interface CelebrationState {
  queue: (Celebration & { key: number })[];
  push: (c: Celebration) => void;
  dismiss: (key: number) => void;
}

let key = 0;

/** Short-lived UI events (toasts, badge unlocks). Not saved. */
export const useCelebrations = create<CelebrationState>()((set) => ({
  queue: [],
  push: (c) => set((s) => ({ queue: [...s.queue, { ...c, key: ++key }].slice(-6) })),
  dismiss: (k) => set((s) => ({ queue: s.queue.filter((c) => c.key !== k) })),
}));

export const celebrate = (c: Celebration) => useCelebrations.getState().push(c);
