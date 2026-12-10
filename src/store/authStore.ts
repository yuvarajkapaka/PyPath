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
  /** Set while the user is choosing a new password from a reset link. */
  recovering: boolean;
}

export const useAuth = create<AuthState>(() => ({ status: "unknown", account: null, recovering: false }));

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
    provider: String(u.app_metadata?.provider ?? "email"),
  };
}

let wired: Promise<SupabaseClient> | null = null;

/** Load the client and follow sign-in/out events (once). */
function wire(): Promise<SupabaseClient> {
  wired ??= getSupabase().then((sb) => {
    sb.auth.onAuthStateChange((event, session) => {
      const account = toAccount(session);
      useAuth.setState({
        status: account ? "signed-in" : "signed-out",
        account,
        ...(event === "PASSWORD_RECOVERY" ? { recovering: true } : {}),
      });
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

/** Friendly messages. Sign-in failures never say whether the email has an account. */
export function authMessage(e: AuthError | Error | null | undefined): string {
  if (!e) return "";
  const code = (e as AuthError).code ?? "";
  const msg = e.message ?? "";
  if (code === "invalid_credentials" || /invalid login/i.test(msg)) return "That email and password don't match. Check them and try again.";
  if (code === "email_not_confirmed") return "Please confirm your email first: we sent you a link when you signed up.";
  if (code === "weak_password" || /password/i.test(msg) && /weak|short|least/i.test(msg))
    return "Choose a stronger password: at least 8 characters, mixing letters and numbers.";
  if (code === "over_email_send_rate_limit" || code === "over_request_rate_limit" || /rate limit/i.test(msg))
    return "Too many tries. Please wait a minute and try again.";
  if (code === "same_password") return "That's your current password. Pick a new one.";
  // "Secure password change" is on: changing a password needs a sign-in from the last 24 hours.
  if (code === "reauthentication_needed" || /reauthenticat/i.test(msg))
    return "For your safety, please sign out and sign in again (or use “Forgot password?”), then change your password.";
  if (code === "signup_disabled") return "New sign-ups are paused right now.";
  if (/fetch|network/i.test(msg)) return "Couldn't reach the server. Check your connection.";
  return "Something went wrong. Please try again.";
}

const origin = () => location.origin;

export async function signInWithPassword(email: string, password: string) {
  const sb = await wire();
  const { error } = await sb.auth.signInWithPassword({ email: email.trim(), password });
  return error;
}

export async function signUp(email: string, password: string, name: string) {
  const sb = await wire();
  const { data, error } = await sb.auth.signUp({
    email: email.trim(),
    password,
    options: { data: { name: name.trim().slice(0, 60) }, emailRedirectTo: `${origin()}/auth/callback` },
  });
  // With email confirmation on, there is no session until the link is clicked.
  return { error, needsConfirm: !error && !data.session };
}

export async function signInWithGitHub(next?: string) {
  const sb = await wire();
  const to = `${origin()}/auth/callback?next=${encodeURIComponent(safeNext(next))}`;
  const { error } = await sb.auth.signInWithOAuth({ provider: "github", options: { redirectTo: to } });
  return error;
}

export async function sendPasswordReset(email: string) {
  const sb = await wire();
  const { error } = await sb.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${origin()}/auth/reset` });
  return error;
}

export async function updatePassword(password: string) {
  const sb = await wire();
  const { error } = await sb.auth.updateUser({ password });
  if (!error) useAuth.setState({ recovering: false });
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

/** Password rules shown while typing and checked before sending. */
export function passwordProblems(pw: string, email = ""): string[] {
  const out: string[] = [];
  if (pw.length < 8) out.push("at least 8 characters");
  if (!/[a-zA-Z]/.test(pw) || !/\d/.test(pw)) out.push("letters and numbers");
  if (pw.length > 72) out.push("at most 72 characters");
  const local = email.split("@")[0]?.toLowerCase();
  if (local && local.length >= 3 && pw.toLowerCase().includes(local)) out.push("not your email name");
  return out;
}
