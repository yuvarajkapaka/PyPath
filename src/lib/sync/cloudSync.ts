import { create } from "zustand";
import type { SupabaseClient } from "@supabase/supabase-js";
import { useProgress } from "@/store/progressStore";
import { useDsa } from "@/store/dsaStore";
import { mergeDsa, mergeProgress } from "./merge";

/**
 * Keeps this browser's progress and the signed-in user's cloud row in step.
 * On sign-in: download, merge with what's here (guest work is kept), upload the result.
 * After that: every change is uploaded a moment later. Progress still lives in localStorage,
 * so the app works offline exactly as before; the cloud is a copy that follows you around.
 */

export type SyncState = "off" | "syncing" | "saved" | "offline" | "error";
export const useSync = create<{ state: SyncState; at: number | null }>(() => ({ state: "off", at: null }));

const DEBOUNCE = 1500;

let sb: SupabaseClient | null = null;
let userId: string | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;
let unsubs: (() => void)[] = [];
let applying = false;
let dirty = false;

const pickProgress = () => {
  const s = useProgress.getState();
  return useProgress.persist.getOptions().partialize?.(s) ?? s;
};
const pickDsa = () => {
  const { items, quickTest, lastItem, clearedSteps } = useDsa.getState();
  return { items, quickTest, lastItem, clearedSteps };
};

async function push(): Promise<void> {
  if (!sb || !userId) return;
  clearTimeout(timer);
  dirty = false;
  useSync.setState({ state: "syncing" });
  const { error } = await sb
    .from("progress")
    .upsert({ user_id: userId, python: pickProgress(), dsa: pickDsa() }, { onConflict: "user_id" });
  if (error) {
    dirty = true;
    useSync.setState({ state: navigator.onLine ? "error" : "offline" });
    return;
  }
  useSync.setState({ state: "saved", at: Date.now() });
}

function schedule() {
  if (applying) return;
  dirty = true;
  clearTimeout(timer);
  timer = setTimeout(() => void push(), DEBOUNCE);
}

function onOnline() {
  if (dirty) void push();
}
function onHide() {
  if (document.visibilityState === "hidden" && dirty) void push();
}

export async function startSync(client: SupabaseClient, uid: string) {
  if (userId === uid && unsubs.length) return;
  stopSync();
  sb = client;
  userId = uid;
  useSync.setState({ state: "syncing" });

  const { data, error } = await client.from("progress").select("python, dsa").eq("user_id", uid).maybeSingle();
  if (userId !== uid) return; // signed out meanwhile
  if (error) {
    useSync.setState({ state: navigator.onLine ? "error" : "offline" });
  } else if (data) {
    applying = true;
    useProgress.setState(mergeProgress(pickProgress(), data.python));
    useDsa.setState(mergeDsa(pickDsa(), data.dsa));
    applying = false;
  }

  unsubs = [useProgress.subscribe(schedule), useDsa.subscribe(schedule)];
  window.addEventListener("online", onOnline);
  document.addEventListener("visibilitychange", onHide);
  if (!error) await push();
}

/** Stop following changes. `flush` uploads pending work first; `clearLocal` wipes this browser's copy (sign-out). */
export async function stopSync(opts: { flush?: boolean; clearLocal?: boolean } = {}) {
  if (opts.flush && dirty) await push();
  clearTimeout(timer);
  unsubs.forEach((u) => u());
  unsubs = [];
  window.removeEventListener("online", onOnline);
  document.removeEventListener("visibilitychange", onHide);
  sb = null;
  userId = null;
  dirty = false;
  useSync.setState({ state: "off", at: null });
  if (opts.clearLocal) {
    // A shared computer shouldn't keep the last person's progress. It is safe in the cloud.
    applying = true;
    useProgress.getState().resetAll();
    useDsa.getState().resetDsa();
    applying = false;
  }
}
