import { Link, useLocation } from "react-router";
import { motion } from "motion/react";
import { Icon } from "@/components/ui/Icon";
import { useAuth } from "@/store/authStore";
import { useSync } from "@/lib/sync/cloudSync";
import { authEnabled } from "@/lib/supabase";
import { cn } from "@/lib/cn";

/** Top-bar account entry: "Sign in" for guests, the learner's avatar once signed in. */
export function AccountButton() {
  const { status, account } = useAuth();
  const sync = useSync((s) => s.state);
  const { pathname } = useLocation();
  if (!authEnabled || status === "unknown") return <span className="size-10" aria-hidden="true" />;

  if (status === "signed-in" && account) {
    const shown = account.name ?? account.email ?? "Account";
    return (
      <motion.div whileTap={{ scale: 0.94 }} className="relative">
        <Link
          to="/account"
          aria-label={`Your account (${shown})${sync === "error" ? ", cloud save failed" : ""}`}
          title={shown}
          className="glass grid size-10 place-items-center overflow-hidden rounded-xl hover:border-line-2"
        >
          {account.avatar ? (
            <img src={account.avatar} alt="" referrerPolicy="no-referrer" className="size-full object-cover" />
          ) : (
            <span className="font-display text-sm font-bold text-primary-2">{shown.slice(0, 1).toUpperCase()}</span>
          )}
        </Link>
        {sync === "error" && (
          <span aria-hidden="true" className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full border-2 border-bg bg-danger" />
        )}
      </motion.div>
    );
  }

  const here = pathname.startsWith("/account") || pathname.startsWith("/auth") ? "/learn" : pathname;
  return (
    <Link
      to={`/account?next=${encodeURIComponent(here)}`}
      className={cn(
        "glass inline-flex h-10 items-center gap-2 rounded-xl px-2.5 text-sm font-medium text-ink-2 hover:border-line-2 hover:text-ink sm:px-3",
      )}
    >
      <Icon name="user" size={17} />
      <span className="hidden sm:inline">Sign in</span>
      <span className="sr-only sm:hidden">Sign in</span>
    </Link>
  );
}
