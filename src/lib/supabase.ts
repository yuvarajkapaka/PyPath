import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Supabase project for accounts and cloud progress.
 *
 * Both values are PUBLIC by design (they ship in every browser that opens the site). What keeps
 * each learner's data private is Row Level Security in the database (supabase/migrations).
 * Never put the secret key (sb_secret_…) or the database password in the front end.
 */
const URL = import.meta.env.VITE_SUPABASE_URL || "https://wnnuuyvaqxvfuujlixxc.supabase.co";
const KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_74LGPqm8aPDp0mAtVfnhQw_TTfDh9uS";

export const SUPABASE_URL = URL;
export const authEnabled = Boolean(URL && KEY);

/** Where supabase-js keeps the session; used to tell, without loading the library, whether someone is signed in. */
const projectRef = (() => {
  try {
    return new globalThis.URL(URL).hostname.split(".")[0];
  } catch {
    return "";
  }
})();
export const SESSION_KEY = `sb-${projectRef}-auth-token`;

let client: Promise<SupabaseClient> | null = null;

/** The client is ~45 kB, so it loads only when someone signs in or already has a session. */
export function getSupabase(): Promise<SupabaseClient> {
  client ??= import("@supabase/supabase-js").then(({ createClient }) =>
    createClient(URL, KEY, {
      auth: {
        // PKCE: the OAuth code in the callback URL is useless without the verifier kept in this browser.
        flowType: "pkce",
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        storageKey: SESSION_KEY,
      },
    }),
  );
  return client;
}

/** True if this browser has a stored session or is returning from a sign-in link. */
export function hasSessionHint() {
  try {
    if (localStorage.getItem(SESSION_KEY)) return true;
  } catch {
    /* storage blocked */
  }
  const q = new URLSearchParams(location.search);
  return q.has("code") || location.hash.includes("access_token") || location.hash.includes("error_description");
}

/**
 * Only same-site paths may be used as "where to go after signing in", so a crafted link
 * can't bounce someone to another website (open redirect).
 */
export function safeNext(next: string | null | undefined, fallback = "/learn") {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) return fallback;
  return next;
}
