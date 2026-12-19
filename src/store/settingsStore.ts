import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Theme = "dark" | "light";
export type Track = "python" | "dsa";

interface SettingsState {
  theme: Theme;
  /** The learning track opened last; "Learn" in the nav goes back to it. */
  track: Track;
  /** Reading aloud: the chosen voice (null = best one on this device) and its speed. */
  voiceURI: string | null;
  voiceRate: number;
  /** The buddies in "Picture it" scenes talk aloud (only after Play is pressed); off = words only. */
  buddyVoice: boolean;
  setVoice: (uri: string | null) => void;
  setVoiceRate: (rate: number) => void;
  setBuddyVoice: (on: boolean) => void;
  toggleTheme: () => void;
  setTheme: (t: Theme) => void;
  setTrack: (t: Track) => void;
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.classList.toggle("light", theme === "light");
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#0B1220" : "#F4F6FB");
}

export const useSettings = create<SettingsState>()(
  persist(
    (set, get) => ({
      theme: "dark",
      track: "python",
      setTrack: (track) => set({ track }),
      voiceURI: null,
      voiceRate: 1,
      buddyVoice: true,
      setVoice: (voiceURI) => set({ voiceURI }),
      setVoiceRate: (voiceRate) => set({ voiceRate }),
      setBuddyVoice: (buddyVoice) => set({ buddyVoice }),
      toggleTheme: () => {
        const next: Theme = get().theme === "dark" ? "light" : "dark";
        const swap = () => {
          applyTheme(next);
          set({ theme: next });
        };
        // A soft cross-fade between themes where the browser supports it (opacity only).
        const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
        const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (doc.startViewTransition && !reduce) doc.startViewTransition(swap);
        else swap();
      },
      setTheme: (t) => {
        applyTheme(t);
        set({ theme: t });
      },
    }),
    {
      name: "pypath-settings",
      onRehydrateStorage: () => (state) => {
        if (state) applyTheme(state.theme);
      },
    },
  ),
);
