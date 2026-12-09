import { useEffect } from "react";
import { create } from "zustand";

/** Open/closed state of the Ctrl+K search, shared by the nav button and the global shortcut. */
export const usePalette = create<{ open: boolean; setOpen: (open: boolean) => void }>()((set) => ({
  open: false,
  setOpen: (open) => set({ open }),
}));

export const openPalette = () => usePalette.getState().setOpen(true);

/** The palette module, loaded on first open (or warmed when the user hovers or focuses the nav button). */
export const loadPalette = () => import("./CommandPalette");

function isTyping(el: EventTarget | null) {
  if (!(el instanceof HTMLElement)) return false;
  // Monaco takes typing through a plain <div> (EditContext), so check for the editor itself too.
  return (
    el.isContentEditable ||
    el.tagName === "INPUT" ||
    el.tagName === "TEXTAREA" ||
    el.tagName === "SELECT" ||
    el.getAttribute("role") === "textbox" ||
    !!el.closest(".monaco-editor")
  );
}

/** Ctrl+K / ⌘K anywhere, or "/" when not typing, opens the search. Keys the code editor uses never reach here. */
export function usePaletteShortcut() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.isComposing) return;
      const combo = (e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === "k";
      const slash = e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey && !isTyping(e.target);
      if (!combo && !slash) return;
      // Inside Monaco, Ctrl+K starts the editor's own chords: leave it alone.
      if (combo && e.target instanceof HTMLElement && e.target.closest(".monaco-editor")) return;
      e.preventDefault();
      const { open, setOpen } = usePalette.getState();
      setOpen(combo ? !open : true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
}

export const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
