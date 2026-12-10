import { create } from "zustand";
import type { AuthError, Session, SupabaseClient } from "@supabase/supabase-js";
import { authEnabled, getSupabase, hasSessionHint, safeNext } from "@/lib/supabase";
import { flushSync, startSync, stopSync } from "@/lib/sync/cloudSync";

export interface Account {
  id: string;
  email: string | null;
  name: string | null;
  avatar: string | null;
  provider: string;
}

type Status = "unknown" | "signed-out" | "signed-in";

interface AuthState {
  status: Status;
  account: Account | null;
}

export const useAuth = create<AuthState>(() => ({ status: "unknown", account: null }));

function toAccount(s: Session | null): Account | null {
  const u = s?.user;
  if (!u) return null;
  const m = (u.user_metadata ?? {}) as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim().slice(0, 80) : null);
  const avatar = str(m.avatar_url);
  return {
    id: u.id,
    email: u.email ?? null,
    name: str(m.name) ?? str(m.full_name) ?? str(m.user_name),
    // Only https avatars (GitHub's CDN); anything else is dropped.
    avatar: avatar && avatar.startsWith("https://") ? avatar : null,
    provider: String(u.app_metadata?.provider ?? "github"),
  };
}

let wired: Promise<SupabaseClient> | null = null;

/** Load the client and follow sign-in/out events (once). */
function wire(): Promise<SupabaseClient> {
  wired ??= getSupabase().then((sb) => {
    sb.auth.onAuthStateChange((event, session) => {
      const account = toAccount(session);
      useAuth.setState({ status: account ? "signed-in" : "signed-out", account });
      if (event === "SIGNED_OUT") stopSync({ clearLocal: true });
      // Defer: supabase-js warns against awaiting other calls inside this callback.
      else if (account && (event === "INITIAL_SESSION" || event === "SIGNED_IN")) setTimeout(() => void startSync(sb, account.id), 0);
    });
    return sb;
  });
  return wired;
}

/** Called once at start-up: only loads Supabase if this browser looks signed in. */
export function initAuth() {
  if (!authEnabled) return useAuth.setState({ status: "signed-out" });
  if (hasSessionHint()) void wire();
  else useAuth.setState({ status: "signed-out" });
}

/** For the account pages: make sure the client is ready. */
export const ensureAuth = () => wire();

// ------------------------------------------------------------------ actions ---

/** Friendly messages for sign-in problems. */
export function authMessage(e: AuthError | Error | null | undefined): string {
  if (!e) return "";
  const code = (e as AuthError).code ?? "";
  const msg = e.message ?? "";
  if (code === "over_request_rate_limit" || /rate limit/i.test(msg)) return "Too many tries. Please wait a minute and try again.";
  if (code === "signup_disabled") return "New sign-ups are paused right now.";
  if (/fetch|network/i.test(msg)) return "Couldn't reach the server. Check your connection.";
  return "Something went wrong. Please try again.";
}

const origin = () => location.origin;

export async function signInWithGitHub(next?: string) {
  const sb = await wire();
  const to = `${origin()}/auth/callback?next=${encodeURIComponent(safeNext(next))}`;
  const { error } = await sb.auth.signInWithOAuth({ provider: "github", options: { redirectTo: to } });
  return error;
}

/**
 * Saves anything unsaved, then ends the session and clears this browser's copy.
 * If the last changes can't be saved (offline), nothing is signed out unless `force` is set,
 * and even then this browser keeps its copy so no progress is lost.
 */
export async function signOut(force = false): Promise<"ok" | "unsaved"> {
  const sb = await wire();
  if (!(await flushSync()) && !force) return "unsaved";
  await sb.auth.signOut({ scope: "local" });
  return "ok";
}

export async function deleteAccount() {
  const sb = await wire();
  stopSync();
  const { error } = await sb.rpc("delete_my_account");
  if (error) return error;
  await sb.auth.signOut({ scope: "local" });
  return null;
}

