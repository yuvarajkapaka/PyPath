import { useEffect, useSyncExternalStore } from "react";

/**
 * Lets the "Skip to the code editor" link know whether the page has an editable editor. Editors on a
 * page register while mounted; the link only renders while at least one is there.
 */
let count = 0;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function useRegisterEditor(active: boolean) {
  useEffect(() => {
    if (!active) return;
    count++;
    emit();
    return () => {
      count--;
      emit();
    };
  }, [active]);
}

export function useHasEditor() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => count > 0,
  );
}

/** Focus the first editable editor on the page: the light view, or Monaco's text area once it's loaded. */
export function focusFirstEditor() {
  const el = document.querySelector<HTMLElement>("main [data-code-editor][tabindex], main [data-code-editor] textarea");
  if (!el) return;
  el.scrollIntoView({ block: "center" });
  el.focus({ preventScroll: true });
}
