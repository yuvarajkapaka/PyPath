import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { create } from "zustand";
import { Icon } from "@/components/ui/Icon";
import { isMac, modKey } from "@/lib/platform";

const alt = isMac ? "⌥" : "Alt";

/** Open/closed state of the keyboard shortcuts sheet ("?" anywhere, or the link in the search footer). */
export const useShortcuts = create<{ open: boolean; setOpen: (open: boolean) => void }>()((set) => ({
  open: false,
  setOpen: (open) => set({ open }),
}));
export const openShortcuts = () => useShortcuts.getState().setOpen(true);

type Row = { keys: string[][]; what: string };
const GROUPS: { title: string; icon: "search" | "code" | "play" | "keyboard"; rows: Row[] }[] = [
  {
    title: "Anywhere",
    icon: "search",
    rows: [
      { keys: [[modKey, "K"], ["/"]], what: "Search lessons, problems and pages" },
      { keys: [["?"]], what: "Show this list" },
      { keys: [["Tab"]], what: "First press: skip to the content, or to the code editor" },
    ],
  },
  {
    title: "Code editor",
    icon: "code",
    rows: [
      { keys: [["Enter"]], what: "Start editing (when the editor has focus)" },
      { keys: [[modKey, "Enter"]], what: "Run the code" },
      { keys: [[modKey, "Shift", "Enter"]], what: "Check your answer" },
      { keys: [[modKey, "S"]], what: "Save the snippet (Playground)" },
      { keys: [[modKey, "/"]], what: "Comment or uncomment the line" },
      { keys: [[alt, "↑"], [alt, "↓"]], what: "Move the line up or down" },
      { keys: [[modKey, "D"]], what: "Also select the next match" },
      { keys: [[modKey, "F"]], what: "Find in the code" },
      { keys: [isMac ? ["Ctrl", "Shift", "M"] : ["Ctrl", "M"]], what: "Let Tab leave the editor (keyboard users)" },
    ],
  },
  {
    title: "Pictures and Visualize",
    icon: "play",
    rows: [
      { keys: [["←"], ["→"]], what: "Step back or forward" },
      { keys: [["Home"], ["End"]], what: "Jump to the first or last step" },
      { keys: [["Space"]], what: "Play or pause" },
      { keys: [["1"], ["4"]], what: "Answer a Predict question" },
      { keys: [["Esc"]], what: "Leave Visualize" },
    ],
  },
  {
    title: "Lists and tabs",
    icon: "keyboard",
    rows: [
      { keys: [["↑"], ["↓"]], what: "Move through search results" },
      { keys: [["←"], ["→"]], what: "Switch tabs on a problem page" },
    ],
  },
];

function isTyping(e: KeyboardEvent) {
  const el = e.target;
  if (!(el instanceof HTMLElement)) return false;
  return el.isContentEditable || el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.getAttribute("role") === "textbox";
}

function Keys({ keys }: { keys: string[][] }) {
  return (
    <span className="flex shrink-0 items-center justify-end gap-1 whitespace-nowrap">
      {keys.map((combo, i) => (
        <span key={i} className="inline-flex items-center gap-1">
          {i > 0 && <span className="px-0.5 text-[11px] text-muted">{keys.length === 2 && /^\d$/.test(combo[0]) ? "–" : "or"}</span>}
          {combo.map((k, j) => (
            <span key={j} className="inline-flex items-center gap-1">
              {j > 0 && <span className="text-[11px] text-muted">+</span>}
              <kbd className="kbd min-w-6 text-center">{k}</kbd>
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

function ShortcutsDialog({ onClose }: { onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const back = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => back?.focus?.();
  }, []);
  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-start justify-center px-3 pt-[6vh] sm:pt-[10vh]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
    >
      <div className="absolute inset-0 bg-black/55 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="shortcuts-title"
        onKeyDown={(e) => {
          if (e.key === "Escape" || e.key === "?") {
            e.preventDefault();
            onClose();
          } else if (e.key === "Tab") {
            // The close button is the only control: keep focus inside the dialog.
            e.preventDefault();
            closeRef.current?.focus();
          }
        }}
        initial={{ opacity: 0, y: -12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.98 }}
        transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
        className="glass-strong relative flex max-h-[min(40rem,86vh)] w-full max-w-2xl flex-col overflow-hidden rounded-2xl shadow-2xl"
      >
        <div className="flex shrink-0 items-center gap-3 border-b border-line px-4 py-3">
          <span className="grid size-8 place-items-center rounded-lg border border-line bg-surface-2 text-primary-2">
            <Icon name="keyboard" size={16} />
          </span>
          <h2 id="shortcuts-title" className="flex-1 font-semibold text-ink">
            Keyboard shortcuts
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid size-8 place-items-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-ink focus-visible:ring-2 focus-visible:ring-primary-2/60 focus-visible:outline-none"
          >
            <Icon name="x" size={16} />
          </button>
        </div>
        <div className="grid min-h-0 gap-x-6 gap-y-5 overflow-y-auto p-4 sm:grid-cols-2 sm:p-5">
          {GROUPS.map((g) => (
            <section key={g.title} aria-labelledby={`sc-${g.icon}`}>
              <h3 id={`sc-${g.icon}`} className="mb-2 flex items-center gap-2 text-[11px] font-semibold tracking-wider text-muted uppercase">
                <Icon name={g.icon} size={13} /> {g.title}
              </h3>
              <dl className="space-y-1.5">
                {g.rows.map((r) => (
                  <div key={r.what} className="flex items-center justify-between gap-3 rounded-lg px-2 py-1.5 odd:bg-surface-2/50">
                    <dt className="order-2">
                      <Keys keys={r.keys} />
                    </dt>
                    <dd className="order-1 min-w-0 text-sm text-ink-2">{r.what}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

/** Mounts the "?" shortcut and the sheet it opens. */
export function ShortcutsHost() {
  const { open, setOpen } = useShortcuts();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.isComposing || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key !== "?" || isTyping(e)) return;
      if (e.target instanceof HTMLElement && e.target.closest(".monaco-editor")) return;
      e.preventDefault();
      setOpen(!useShortcuts.getState().open);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);
  return <AnimatePresence>{open && <ShortcutsDialog key="shortcuts" onClose={() => setOpen(false)} />}</AnimatePresence>;
}
