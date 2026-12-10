import { useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Spinner } from "@/components/ui/Spinner";
import {
  authMessage,
  deleteAccount,
  ensureAuth,
  passwordProblems,
  sendPasswordReset,
  signInWithGitHub,
  signInWithPassword,
  signOut,
  signUp,
  useAuth,
} from "@/store/authStore";
import { useSync } from "@/lib/sync/cloudSync";
import { useProgress } from "@/store/progressStore";
import { authEnabled, safeNext } from "@/lib/supabase";
import { easeOut } from "@/lib/motion";
import { cn } from "@/lib/cn";

type Mode = "signin" | "signup" | "forgot";

export default function Account() {
  const status = useAuth((s) => s.status);
  const [params] = useSearchParams();
  const initial = params.get("mode");
  const [mode, setMode] = useState<Mode>(initial === "signup" ? "signup" : initial === "forgot" ? "forgot" : "signin");
  const next = safeNext(params.get("next"));

  useEffect(() => {
    if (authEnabled) void ensureAuth();
  }, []);

  if (!authEnabled) {
    return (
      <Shell>
        <p className="text-ink-2">Accounts aren't set up on this copy of PyPath. Your progress is saved in this browser.</p>
      </Shell>
    );
  }
  if (status === "unknown") {
    return (
      <Shell>
        <div className="grid place-items-center py-10">
          <Spinner size={22} />
        </div>
      </Shell>
    );
  }
  if (status === "signed-in") return <Profile />;

  return (
    <Shell
      title={mode === "signup" ? "Create your account" : mode === "forgot" ? "Reset your password" : "Welcome back"}
      subtitle={
        mode === "forgot"
          ? "We'll email you a link to choose a new password."
          : "Save your progress to the cloud and pick up on any device. Learning without an account still works."
      }
    >
      {mode !== "forgot" && (
        <>
          <GitHubButton next={next} />
          <div className="my-5 flex items-center gap-3 text-xs text-muted">
            <span className="h-px flex-1 bg-line" /> or with email <span className="h-px flex-1 bg-line" />
          </div>
        </>
      )}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.2, ease: easeOut } }}
          exit={{ opacity: 0, transition: { duration: 0.08 } }}
        >
          {mode === "signin" && <SignInForm next={next} onForgot={() => setMode("forgot")} />}
          {mode === "signup" && <SignUpForm />}
          {mode === "forgot" && <ForgotForm />}
        </motion.div>
      </AnimatePresence>
      <p className="mt-6 text-center text-sm text-muted">
        {mode === "signin" ? (
          <>
            New to PyPath?{" "}
            <button type="button" className="font-semibold text-primary-2 hover:underline" onClick={() => setMode("signup")}>
              Create an account
            </button>
          </>
        ) : (
          <>
            {mode === "signup" ? "Already have an account? " : "Remembered it? "}
            <button type="button" className="font-semibold text-primary-2 hover:underline" onClick={() => setMode("signin")}>
              Sign in
            </button>
          </>
        )}
      </p>
    </Shell>
  );
}

// ------------------------------------------------------------------ layout ---

function Shell({ title = "Your account", subtitle, children }: { title?: string; subtitle?: string; children: ReactNode }) {
  return (
    <Container className="pt-10 pb-16 sm:pt-16">
      <div className="mx-auto max-w-md">
        <h1 className="text-3xl font-semibold sm:text-4xl">{title}</h1>
        {subtitle && <p className="mt-2 text-pretty text-muted">{subtitle}</p>}
        <div className="glass mt-7 rounded-[var(--radius-card)] p-5 sm:p-7">{children}</div>
      </div>
    </Container>
  );
}

function Field({
  label,
  type = "text",
  value,
  onChange,
  autoComplete,
  hint,
  invalid,
  maxLength = 254,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete: string;
  hint?: ReactNode;
  invalid?: boolean;
  maxLength?: number;
}) {
  const id = useId();
  const [show, setShow] = useState(false);
  const isPw = type === "password";
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-sm font-medium text-ink-2">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={isPw && show ? "text" : type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          maxLength={maxLength}
          required
          spellCheck={false}
          aria-invalid={invalid || undefined}
          aria-describedby={hint ? `${id}-hint` : undefined}
          className={cn(
            "h-11 w-full rounded-xl border bg-surface px-3.5 text-[15px] text-ink transition-colors outline-none placeholder:text-muted",
            "focus:border-primary-2 focus:ring-2 focus:ring-primary-2/25",
            invalid ? "border-danger/60" : "border-line-2",
            isPw && "pr-16",
          )}
        />
        {isPw && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-pressed={show}
            aria-label={show ? "Hide password" : "Show password"}
            className="absolute inset-y-1.5 right-1.5 rounded-lg px-2.5 text-xs font-semibold text-muted hover:bg-surface-2 hover:text-ink"
          >
            {show ? "Hide" : "Show"}
          </button>
        )}
      </div>
      {hint && (
        <div id={`${id}-hint`} className="text-xs text-muted">
          {hint}
        </div>
      )}
    </div>
  );
}

function Alert({ tone, children }: { tone: "error" | "ok"; children: ReactNode }) {
  return (
    <motion.p
      role={tone === "error" ? "alert" : "status"}
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "rounded-xl border px-3.5 py-2.5 text-sm",
        tone === "error" ? "border-danger/40 bg-danger/10 text-ink" : "border-success/40 bg-success/10 text-ink",
      )}
    >
      {children}
    </motion.p>
  );
}

function GitHubMark() {
  return (
    <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

function GitHubButton({ next }: { next: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  return (
    <div className="space-y-3">
      <Button
        variant="secondary"
        size="lg"
        className="w-full"
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          setError("");
          const err = await signInWithGitHub(next);
          // On success the browser leaves for GitHub; we only get here on failure.
          if (err) {
            setError(authMessage(err));
            setBusy(false);
          }
        }}
      >
        {busy ? <Spinner size={16} /> : <GitHubMark />} Continue with GitHub
      </Button>
      {error && <Alert tone="error">{error}</Alert>}
    </div>
  );
}

// ------------------------------------------------------------------- forms ---

/** Shared submit wrapper: one request at a time, and a short cool-down after failures. */
function useSubmit() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [fails, setFails] = useState(0);
  async function run(fn: () => Promise<string | null>) {
    if (busy) return;
    setBusy(true);
    setError("");
    // Slow down repeated guessing in this tab (the server also rate-limits).
    if (fails >= 3) await new Promise((r) => setTimeout(r, Math.min(8000, 1000 * 2 ** (fails - 3))));
    const msg = await fn().catch(() => "Something went wrong. Please try again.");
    setBusy(false);
    if (msg) {
      setError(msg);
      setFails((f) => f + 1);
    } else setFails(0);
  }
  return { busy, error, setError, run };
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function SignInForm({ next, onForgot }: { next: string; onForgot: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { busy, error, run } = useSubmit();
  const navigate = useNavigate();

  function submit(e: FormEvent) {
    e.preventDefault();
    void run(async () => {
      if (!EMAIL_RE.test(email.trim())) return "Enter a valid email address.";
      const err = await signInWithPassword(email, password);
      if (err) return authMessage(err);
      navigate(next, { replace: true });
      return null;
    });
  }

  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <Field label="Email" type="email" value={email} onChange={setEmail} autoComplete="email" />
      <Field label="Password" type="password" value={password} onChange={setPassword} autoComplete="current-password" maxLength={72} />
      <div className="-mt-1 text-right">
        <button type="button" onClick={onForgot} className="text-xs font-semibold text-muted hover:text-ink">
          Forgot password?
        </button>
      </div>
      {error && <Alert tone="error">{error}</Alert>}
      <Button type="submit" size="lg" className="w-full" disabled={busy}>
        {busy ? <Spinner size={16} /> : null} Sign in
      </Button>
    </form>
  );
}

function SignUpForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [sent, setSent] = useState(false);
  const { busy, error, run } = useSubmit();
  const problems = passwordProblems(password, email);
  const xp = useProgress((s) => s.xp);

  function submit(e: FormEvent) {
    e.preventDefault();
    void run(async () => {
      if (!name.trim()) return "Tell us what to call you.";
      if (!EMAIL_RE.test(email.trim())) return "Enter a valid email address.";
      if (problems.length) return `Your password needs ${problems.join(", ")}.`;
      const { error: err, needsConfirm } = await signUp(email, password, name);
      if (err) return authMessage(err);
      if (needsConfirm) setSent(true);
      return null;
    });
  }

  if (sent) {
    return (
      <div className="space-y-3 text-center">
        <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-primary/20 text-primary-2">
          <Icon name="mail" size={22} />
        </span>
        <p className="font-display text-lg font-semibold">Check your email</p>
        <p className="text-sm text-ink-2">
          If <strong className="text-ink">{email.trim()}</strong> can be used, we've sent a link to confirm it. Open it on this device to finish.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <Field label="Your name" value={name} onChange={setName} autoComplete="nickname" maxLength={60} />
      <Field label="Email" type="email" value={email} onChange={setEmail} autoComplete="email" />
      <Field
        label="Password"
        type="password"
        value={password}
        onChange={setPassword}
        autoComplete="new-password"
        maxLength={72}
        invalid={password.length > 0 && problems.length > 0}
        hint={
          <ul className="flex flex-wrap gap-x-3 gap-y-1">
            {["at least 8 characters", "letters and numbers"].map((rule) => {
              const ok = password.length > 0 && !problems.includes(rule);
              return (
                <li key={rule} className={cn("inline-flex items-center gap-1", ok && "text-success")}>
                  <Icon name={ok ? "check" : "minus"} size={12} strokeWidth={3} /> {rule}
                </li>
              );
            })}
          </ul>
        }
      />
      {xp > 0 && (
        <p className="flex items-start gap-2 rounded-xl bg-surface-2 px-3 py-2.5 text-xs text-ink-2">
          <Icon name="cloud" size={15} className="mt-px shrink-0 text-primary-2" />
          The {xp} XP and progress in this browser will be saved to your new account.
        </p>
      )}
      {error && <Alert tone="error">{error}</Alert>}
      <Button type="submit" size="lg" className="w-full" disabled={busy}>
        {busy ? <Spinner size={16} /> : null} Create account
      </Button>
    </form>
  );
}

function ForgotForm() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const { busy, error, run } = useSubmit();

  function submit(e: FormEvent) {
    e.preventDefault();
    void run(async () => {
      if (!EMAIL_RE.test(email.trim())) return "Enter a valid email address.";
      const err = await sendPasswordReset(email);
      // Same answer whether or not the email has an account.
      if (err && /rate limit/i.test(err.message)) return authMessage(err);
      setSent(true);
      return null;
    });
  }

  if (sent) {
    return <Alert tone="ok">If an account uses {email.trim()}, a reset link is on its way. It works once and expires in an hour.</Alert>;
  }
  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <Field label="Email" type="email" value={email} onChange={setEmail} autoComplete="email" />
      {error && <Alert tone="error">{error}</Alert>}
      <Button type="submit" size="lg" className="w-full" disabled={busy}>
        {busy ? <Spinner size={16} /> : null} Send reset link
      </Button>
    </form>
  );
}

// ----------------------------------------------------------------- profile ---

function SyncLine() {
  const { state, at } = useSync();
  const text = {
    off: "Cloud sync is off",
    syncing: "Saving…",
    saved: at ? `Saved to the cloud at ${new Date(at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}` : "Saved to the cloud",
    offline: "Offline: changes are kept here and will upload when you're back",
    error: "Couldn't save to the cloud. We'll keep trying.",
  }[state];
  return (
    <p className={cn("flex items-center gap-2 text-sm", state === "error" ? "text-danger" : "text-muted")}>
      <Icon name="cloud" size={16} className={state === "saved" ? "text-success" : undefined} />
      {text}
    </p>
  );
}

function Profile() {
  const account = useAuth((s) => s.account)!;
  const xp = useProgress((s) => s.xp);
  const completed = useProgress((s) => Object.keys(s.completed).length);
  const [busy, setBusy] = useState(false);
  const [confirm, setConfirm] = useState("");
  const [showDelete, setShowDelete] = useState(false);
  const [error, setError] = useState("");
  const [unsaved, setUnsaved] = useState(false);
  const navigate = useNavigate();
  const shown = account.name ?? account.email ?? "Learner";

  return (
    <Shell title="Your account">
      <div className="flex items-center gap-4">
        {account.avatar ? (
          <img src={account.avatar} alt="" referrerPolicy="no-referrer" className="size-14 rounded-2xl border border-line object-cover" />
        ) : (
          <span className="grid size-14 place-items-center rounded-2xl bg-primary/20 font-display text-xl font-bold text-primary-2">
            {shown.slice(0, 1).toUpperCase()}
          </span>
        )}
        <div className="min-w-0">
          <p className="truncate font-display text-lg font-semibold">{shown}</p>
          {account.email && <p className="truncate text-sm text-muted">{account.email}</p>}
          <p className="mt-0.5 text-xs text-muted">Signed in with {account.provider === "github" ? "GitHub" : "email"}</p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-line bg-surface p-3">
          <p className="font-display text-2xl font-bold">{xp}</p>
          <p className="text-xs text-muted">XP</p>
        </div>
        <div className="rounded-xl border border-line bg-surface p-3">
          <p className="font-display text-2xl font-bold">{completed}</p>
          <p className="text-xs text-muted">lessons finished</p>
        </div>
      </div>

      <div className="mt-5">
        <SyncLine />
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Button
          variant="secondary"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            const result = await signOut(unsaved);
            if (result === "unsaved") {
              setUnsaved(true);
              setBusy(false);
              return;
            }
            navigate("/", { replace: true });
          }}
        >
          <Icon name="logout" size={16} /> {unsaved ? "Sign out anyway" : "Sign out"}
        </Button>
        {account.provider === "email" && (
          <Link to="/auth/reset" className="inline-flex h-10 items-center rounded-xl px-3 text-sm font-medium text-ink-2 hover:bg-surface-2 hover:text-ink">
            Change password
          </Link>
        )}
      </div>
      {unsaved ? (
        <p role="alert" className="mt-3 text-sm text-danger">
          Your latest progress hasn't reached the cloud yet (are you offline?). Reconnect and try again. If you sign
          out anyway, this browser keeps its copy so nothing is lost.
        </p>
      ) : (
        <p className="mt-3 text-xs text-muted">Signing out removes your progress from this browser. It stays safe in your account.</p>
      )}

      <div className="mt-8 border-t border-line pt-5">
        {!showDelete ? (
          <button type="button" onClick={() => setShowDelete(true)} className="text-sm font-semibold text-danger hover:underline">
            Delete my account…
          </button>
        ) : (
          <form
            className="space-y-3"
            onSubmit={async (e) => {
              e.preventDefault();
              if (confirm !== "DELETE") return;
              setBusy(true);
              const err = await deleteAccount();
              setBusy(false);
              if (err) setError(authMessage(err));
              else navigate("/", { replace: true });
            }}
          >
            <p className="text-sm text-ink-2">
              This permanently deletes your account and its cloud progress. Type <strong className="font-mono text-ink">DELETE</strong> to confirm.
            </p>
            <Field label="Confirm" value={confirm} onChange={setConfirm} autoComplete="off" maxLength={10} />
            {error && <Alert tone="error">{error}</Alert>}
            <div className="flex gap-3">
              <Button type="submit" variant="danger" disabled={busy || confirm !== "DELETE"}>
                Delete forever
              </Button>
              <Button variant="ghost" onClick={() => setShowDelete(false)}>
                Cancel
              </Button>
            </div>
          </form>
        )}
      </div>
    </Shell>
  );
}
