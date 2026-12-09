import { useSyncExternalStore } from "react";

/**
 * Registers the service worker and notices new deploys.
 *
 * The worker calls skipWaiting + clients.claim, so a new build takes control as soon as the browser
 * fetches the new sw.js. Browsers only check for that on full page loads, and PyPath rarely does one
 * (it's a single-page app), so we also ask every 30 minutes and whenever the tab comes back.
 * When a new worker takes over a page that already had one, this tab is still running the old
 * build: `updateReady` turns on and the app offers a reload.
 */

const CHECK_EVERY_MS = 30 * 60 * 1000;

let ready = false;
const listeners = new Set<() => void>();
function setReady() {
  if (ready) return;
  ready = true;
  listeners.forEach((l) => l());
}

export function startServiceWorker() {
  if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return;
  let controlled = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    // The first install also fires this (no old worker then), so only a later switch is an update.
    if (controlled) setReady();
    controlled = true;
  });
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js")
      .then((reg) => {
        let last = Date.now();
        const check = () => {
          // At most once every 5 minutes, and never offline.
          if (!navigator.onLine || Date.now() - last < 5 * 60 * 1000) return;
          last = Date.now();
          reg.update().catch(() => {});
        };
        setInterval(() => {
          last = 0;
          check();
        }, CHECK_EVERY_MS);
        document.addEventListener("visibilitychange", () => {
          if (document.visibilityState === "visible") check();
        });
      })
      .catch(() => {});
  });
}

export function useUpdateReady() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => ready,
  );
}
