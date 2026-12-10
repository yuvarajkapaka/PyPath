import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { Container } from "@/components/layout/Container";
import { Spinner } from "@/components/ui/Spinner";
import { ensureAuth, useAuth } from "@/store/authStore";
import { safeNext } from "@/lib/supabase";

/**
 * Where GitHub sign-in and email-confirmation links land. supabase-js swaps the one-time
 * code in the URL for a session (PKCE), then we move on to a same-site page.
 */
export default function AuthCallback() {
  const status = useAuth((s) => s.status);
  const navigate = useNavigate();
  const [failed, setFailed] = useState(() => {
    const q = new URLSearchParams(location.search + "&" + location.hash.slice(1));
    return q.get("error_description") ?? q.get("error") ?? "";
  });
  // Read once: the URL is cleaned up after the code exchange.
  const [next] = useState(() => safeNext(new URLSearchParams(location.search).get("next")));

  useEffect(() => {
    if (failed) return;
    void ensureAuth();
    const t = setTimeout(() => setFailed("The sign-in link didn't work. It may have expired or been used already."), 12000);
    return () => clearTimeout(t);
  }, [failed]);

  useEffect(() => {
    if (status === "signed-in") navigate(next, { replace: true });
  }, [status, next, navigate]);

  return (
    <Container className="pt-16 pb-16">
      <div className="mx-auto max-w-md text-center">
        {failed ? (
          <>
            <h1 className="text-2xl font-semibold">Couldn't sign you in</h1>
            {/* Shown as text, never as HTML. */}
            <p className="mt-3 text-pretty text-muted">{failed.slice(0, 200)}</p>
            <Link to="/account" className="mt-6 inline-block font-semibold text-primary-2 hover:underline">
              Try again
            </Link>
          </>
        ) : (
          <>
            <Spinner size={24} />
            <p className="mt-4 text-muted">Signing you in…</p>
          </>
        )}
      </div>
    </Container>
  );
}
