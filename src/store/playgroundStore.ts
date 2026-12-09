import { create } from "zustand";
import { persist } from "zustand/middleware";
import { BLANK_CODE } from "@/content/playgroundExamples";

export type PlaygroundSource = { kind: "blank" } | { kind: "example"; id: string } | { kind: "snippet"; id: string };

interface PlaygroundState {
  code: string;
  name: string;
  stdin: string;
  source: PlaygroundSource;
  /** Bumped on every load so the editor remounts with fresh input and output. Not saved. */
  loadKey: number;
  setCode: (code: string) => void;
  setName: (name: string) => void;
  setStdin: (stdin: string) => void;
  load: (p: { code: string; name: string; stdin?: string; source: PlaygroundSource }) => void;
  setSource: (source: PlaygroundSource) => void;
}

/** What's open in the Playground. Survives reloads, so experiments are never lost. */
export const usePlayground = create<PlaygroundState>()(
  persist(
    (set) => ({
      code: BLANK_CODE,
      name: "Untitled",
      stdin: "",
      source: { kind: "blank" },
      loadKey: 0,
      setCode: (code) => set({ code }),
      setName: (name) => set({ name }),
      setStdin: (stdin) => set({ stdin }),
      load: ({ code, name, stdin = "", source }) => set((s) => ({ code, name, stdin, source, loadKey: s.loadKey + 1 })),
      setSource: (source) => set({ source }),
    }),
    {
      name: "pypath-playground",
      version: 1,
      partialize: ({ code, name, stdin, source }) => ({ code, name, stdin, source }),
    },
  ),
);
