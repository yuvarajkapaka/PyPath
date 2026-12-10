import { useEffect, useId, useState, type ReactNode } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { motion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Spinner } from "@/components/ui/Spinner";
import {
  authMessage,
  deleteAccount,
  ensureAuth,
  signInWithGitHub,
  signOut,
  useAuth,
} from "@/store/authStore";
import { useSync } from "@/lib/sync/cloudSync";
import { useProgress } from "@/store/progressStore";
import { authEnabled, safeNext } from "@/lib/supabase";
import { cn } from "@/lib/cn";

export default function Account() {
  const status = useAuth((s) => s.status);
  const [params] = useSearchParams();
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
      title="Sign in to PyPath"
      subtitle="Save your progress to the cloud and pick up on any device. Learning without an account still works."
    >
      <GitHubButton next={next} />
      <p className="mt-5 text-center text-sm text-muted">
        New here? The same button creates your account. PyPath only sees your GitHub name, picture and email
        address, never your code or repositories.
      </p>
      <p className="mt-3 text-center text-sm text-muted">
        No GitHub account?{" "}
        <a href="https://github.com/signup" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary-2 hover:underline">
          Create one for free
        </a>
        .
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
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-sm font-medium text-ink-2">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={type}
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
          )}
        />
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
