import { lazy, Suspense } from "react";
import { AnimatePresence } from "motion/react";
import { Icon } from "@/components/ui/Icon";
import { isMac, loadPalette, openPalette, usePalette, usePaletteShortcut } from "./palette";

const CommandPalette = lazy(loadPalette);

/** Mounts the Ctrl+K shortcut and, once opened, the search dialog (its code loads on first use). */
export function SearchHost() {
  usePaletteShortcut();
  const open = usePalette((s) => s.open);
  return (
    <Suspense fallback={null}>
      <AnimatePresence>{open && <CommandPalette key="palette" />}</AnimatePresence>
    </Suspense>
  );
}

/** Nav bar button: a search field look-alike on wide screens, an icon on phones. */
export function SearchButton() {
  const warm = () => void loadPalette().catch(() => {});
  return (
    <button
      type="button"
      onClick={openPalette}
      onPointerEnter={warm}
      onFocus={warm}
      aria-label="Search (Ctrl+K)"
      aria-keyshortcuts={isMac ? "Meta+K" : "Control+K"}
      className="flex h-9 items-center gap-2 rounded-xl border border-line bg-surface px-2.5 text-sm text-muted transition-colors hover:border-line-2 hover:text-ink lg:w-44 lg:px-3"
    >
      <Icon name="search" size={16} />
      <span className="hidden lg:inline">Search…</span>
      <kbd className="ml-auto hidden rounded border border-line px-1 font-mono text-[10.5px] lg:inline">{isMac ? "⌘K" : "Ctrl K"}</kbd>
    </button>
  );
}
