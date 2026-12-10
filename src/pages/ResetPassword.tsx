import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
import { authMessage, ensureAuth, passwordProblems, updatePassword, useAuth } from "@/store/authStore";

/** Choose a new password: from a reset email link, or from the account page while signed in. */
export default function ResetPassword() {
  const { status, account } = useAuth();
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const navigate = useNavigate();

  useEffect(() => void ensureAuth(), []);

  const problems = passwordProblems(pw, account?.email ?? "");

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    if (problems.length) return setError(`Your password needs ${problems.join(", ")}.`);
    if (pw !== pw2) return setError("The two passwords don't match.");
    setBusy(true);
    setError("");
    const err = await updatePassword(pw);
    setBusy(false);
    if (err) setError(authMessage(err));
    else {
      setDone(true);
      setTimeout(() => navigate("/account", { replace: true }), 1500);
    }
  }

  return (
    <Container className="pt-10 pb-16 sm:pt-16">
      <div className="mx-auto max-w-md">
        <h1 className="text-3xl font-semibold">Choose a new password</h1>
        <div className="glass mt-7 rounded-[var(--radius-card)] p-5 sm:p-7">
          {status === "unknown" ? (
            <div className="grid place-items-center py-8">
              <Spinner size={22} />
            </div>
          ) : status !== "signed-in" ? (
            <p className="text-ink-2">
              This reset link has expired or was already used.{" "}
              <Link to="/account?mode=forgot" className="font-semibold text-primary-2 hover:underline">
                Send a new one
              </Link>
              .
            </p>
          ) : done ? (
            <p role="status" className="text-success">
              Password changed.
            </p>
          ) : (
            <form onSubmit={submit} className="space-y-4" noValidate>
              <label className="block space-y-1.5">
                <span className="text-sm font-medium text-ink-2">New password</span>
                <input
                  type="password"
                  value={pw}
                  onChange={(e) => setPw(e.target.value)}
                  autoComplete="new-password"
                  maxLength={72}
                  required
                  className="h-11 w-full rounded-xl border border-line-2 bg-surface px-3.5 text-ink outline-none focus:border-primary-2 focus:ring-2 focus:ring-primary-2/25"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-sm font-medium text-ink-2">Type it again</span>
                <input
                  type="password"
                  value={pw2}
                  onChange={(e) => setPw2(e.target.value)}
                  autoComplete="new-password"
                  maxLength={72}
                  required
                  className="h-11 w-full rounded-xl border border-line-2 bg-surface px-3.5 text-ink outline-none focus:border-primary-2 focus:ring-2 focus:ring-primary-2/25"
                />
              </label>
              <p className="text-xs text-muted">At least 8 characters, with letters and numbers.</p>
              {error && (
                <p role="alert" className="rounded-xl border border-danger/40 bg-danger/10 px-3.5 py-2.5 text-sm">
                  {error}
                </p>
              )}
              <Button type="submit" size="lg" className="w-full" disabled={busy}>
                {busy ? <Spinner size={16} /> : null} Save password
              </Button>
            </form>
          )}
        </div>
      </div>
    </Container>
  );
}
