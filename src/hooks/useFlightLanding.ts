import { useLayoutEffect, useRef } from "react";
import { flyFrom, takeOrigin } from "@/lib/flight";

/**
 * Ref for an element that should fly in from wherever `markOrigin(key, …)` was last called,
 * e.g. a lesson's header icon growing out of the map node that was clicked.
 */
export function useFlightLanding<T extends HTMLElement = HTMLDivElement>(key: string) {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const from = takeOrigin(key);
    if (from && ref.current) flyFrom(ref.current, from);
  }, [key]);
  return ref;
}
