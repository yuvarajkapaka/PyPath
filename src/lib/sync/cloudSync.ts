import { create } from "zustand";
import type { SupabaseClient } from "@supabase/supabase-js";
import { useProgress } from "@/store/progressStore";
import { useDsa } from "@/store/dsaStore";
import { syncDsa, syncProgress } from "./merge";

/**
 * Keeps this browser's progress and the signed-in user's cloud row in step.
 * Every upload first downloads the cloud copy and merges it in (merge rules never drop work),
 * so a device that was offline, or a second tab with an older copy, can't overwrite newer
 * progress. The merge is three-way against the copy this browser last saved, so what the cloud
 * hasn't changed since then follows this browser. Progress still lives in localStorage, so the
 * app works offline exactly as before.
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
/** The next upload replaces the cloud copy instead of merging (after "Start over"). */
let replaceNext = false;
/** Uploads run one at a time. */
let queue: Promise<unknown> = Promise.resolve();
/** What the cloud last confirmed, so changes that change nothing don't cause uploads. */
let lastSaved = "";

const pickProgress = () => {
  const s = useProgress.getState();
  return useProgress.persist.getOptions().partialize?.(s) ?? s;
};
const pickDsa = () => {
  const { items, quickTest, lastItem, clearedSteps } = useDsa.getState();
  return { items, quickTest, lastItem, clearedSteps };
};

const snapshot = () => JSON.stringify([pickProgress(), pickDsa()]);
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

const failed = () => useSync.setState({ state: navigator.onLine ? "error" : "offline" });

async function upload(): Promise<boolean> {
  const client = sb;
  const uid = userId;
  if (!client || !uid) return false;
  clearTimeout(timer);
  dirty = false;
  const replace = replaceNext;
  replaceNext = false;
  useSync.setState({ state: "syncing" });

  if (!replace) {
    const { data, error } = await client.from("progress").select("python, dsa").eq("user_id", uid).maybeSingle();
    if (userId !== uid) return false; // signed out meanwhile
    if (error) {
      dirty = true;
      failed();
      return false;
    }
    if (data) {
      // Three-way against what this browser last saved, so changes made on purpose here (a deleted
      // snippet, a quiz started again) aren't undone by the older cloud copy. Unknown after a page
      // load: then it's the plain merge, which keeps everything from both sides.
      const [lastPython, lastDsa] = lastSaved ? (JSON.parse(lastSaved) as [unknown, unknown]) : [];
      const python = syncProgress(pickProgress(), data.python, lastPython);
      const dsa = syncDsa(pickDsa(), data.dsa, lastDsa);
      // Only touch the stores when the cloud added something, so the page doesn't re-render for nothing.
      applying = true;
      if (!same(python, pickProgress())) useProgress.setState(python);
      if (!same(dsa, pickDsa())) useDsa.setState(dsa);
      applying = false;
    }
  }

  const sent = snapshot();
  const { error } = await client
    .from("progress")
    .upsert({ user_id: uid, python: pickProgress(), dsa: pickDsa() }, { onConflict: "user_id" });
  if (userId !== uid) return false;
  if (error) {
    dirty = true;
    replaceNext ||= replace;
    failed();
    return false;
  }
  lastSaved = sent;
  if (!dirty) useSync.setState({ state: "saved", at: Date.now() });
  return true;
}

function push(): Promise<boolean> {
  const run = queue.then(upload).catch(() => {
    applying = false;
    dirty = true;
    failed();
    return false;
  });
  queue = run;
  return run;
}

function schedule() {
  if (applying || (!replaceNext && snapshot() === lastSaved)) return;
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
  if (userId === uid) return; // already running (INITIAL_SESSION and SIGNED_IN both arrive)
  void stopSync();
  sb = client;
  userId = uid;
  unsubs = [useProgress.subscribe(schedule), useDsa.subscribe(schedule)];
  window.addEventListener("online", onOnline);
  document.addEventListener("visibilitychange", onHide);
  // First upload downloads and merges the cloud copy (guest work is kept), then saves the result.
  dirty = true;
  await push();
}

/** Upload anything not yet saved. Resolves true when the cloud has everything. */
export async function flushSync(): Promise<boolean> {
  if (!userId) return true;
  if (dirty || replaceNext) await push();
  else await queue;
  return !dirty && !replaceNext;
}

/** After "Start over": the reset should win over the cloud copy instead of being merged away. */
export function replaceCloudCopy() {
  if (!userId) return;
  replaceNext = true;
  dirty = true;
  clearTimeout(timer);
  timer = setTimeout(() => void push(), DEBOUNCE);
}

/** Stop following changes. `clearLocal` wipes this browser's copy (sign-out), but never unsaved work. */
export async function stopSync(opts: { clearLocal?: boolean } = {}) {
  const unsaved = dirty || replaceNext;
  clearTimeout(timer);
  unsubs.forEach((u) => u());
  unsubs = [];
  window.removeEventListener("online", onOnline);
  document.removeEventListener("visibilitychange", onHide);
  sb = null;
  userId = null;
  dirty = false;
  replaceNext = false;
  lastSaved = "";
  useSync.setState({ state: "off", at: null });
  if (opts.clearLocal && !unsaved) {
    // A shared computer shouldn't keep the last person's progress. It is safe in the cloud.
    applying = true;
    useProgress.getState().resetAll();
    useDsa.getState().resetDsa();
    applying = false;
  }
}
