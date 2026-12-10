import { NavLink, useLocation } from "react-router";
import { motion } from "motion/react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { AccountButton } from "./AccountButton";
import { NavStats } from "@/components/game/NavStats";
import { SearchButton } from "@/components/search/SearchHost";
import { Icon, type IconName } from "@/components/ui/Icon";
import { spring } from "@/lib/motion";
import { cn } from "@/lib/cn";
import { useSettings } from "@/store/settingsStore";
import type { ReactNode } from "react";

export const NAV_ITEMS: { to: string; label: string; icon: IconName }[] = [
  { to: "/learn", label: "Learn", icon: "map" },
  { to: "/practice", label: "Practice", icon: "target" },
  { to: "/playground", label: "Playground", icon: "code" },
  { to: "/progress", label: "Progress", icon: "trophy" },
];

const LEARN_PATHS = ["/learn", "/lesson/", "/dsa"];

function useActive() {
  const { pathname } = useLocation();
  return (to: string) =>
    to === "/learn" ? LEARN_PATHS.some((p) => pathname.startsWith(p)) : pathname === to || pathname.startsWith(to + "/");
}

/** "Learn" opens the track used last (Python or DSA). */
function useNavTarget() {
  const track = useSettings((s) => s.track);
  return (to: string) => (to === "/learn" && track === "dsa" ? "/dsa" : to);
}

/** Top bar. On small screens only the logo and actions show; links move to the bottom tab bar. */
export function NavBar({ right }: { right?: ReactNode }) {
  const isActive = useActive();
  const target = useNavTarget();
  return (
    <header className="sticky top-0 z-40">
      <div className="glass-strong border-x-0 border-t-0">
        <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Logo />
          <ul className="hidden items-center gap-1 rounded-2xl border border-line bg-surface p-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.to);
              return (
                <li key={item.to} className="relative">
                  <NavLink
                    to={target(item.to)}
                    className={cn(
                      "relative z-10 flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors",
                      active ? "text-ink" : "text-muted hover:text-ink",
                    )}
                  >
                    <Icon name={item.icon} size={16} />
                    {item.label}
                  </NavLink>
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={spring}
                      className="absolute inset-0 rounded-xl border border-line-2 bg-surface-2"
                    />
                  )}
                </li>
              );
            })}
          </ul>
          <div className="flex items-center gap-2">
            {right}
            <SearchButton />
            <NavStats />
            <ThemeToggle />
            <AccountButton />
          </div>
        </nav>
      </div>
    </header>
  );
}

/** Fixed bottom tab bar for phones and small tablets. */
export function MobileTabBar() {
  const isActive = useActive();
  const target = useNavTarget();
  return (
    <nav
      aria-label="Main"
      className="glass-strong fixed inset-x-3 bottom-3 z-40 rounded-2xl p-1.5 md:hidden"
      style={{ paddingBottom: "max(0.375rem, env(safe-area-inset-bottom))" }}
    >
      <ul className="grid grid-cols-4 gap-1">
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.to);
          return (
            <li key={item.to} className="relative">
              <NavLink
                to={target(item.to)}
                className={cn(
                  "relative z-10 flex flex-col items-center gap-0.5 rounded-xl py-1.5 text-[11px] font-medium transition-colors",
                  active ? "text-ink" : "text-muted",
                )}
              >
                <Icon name={item.icon} size={20} />
                {item.label}
              </NavLink>
              {active && (
                <motion.span
                  layoutId="tab-pill"
                  transition={spring}
                  className="absolute inset-0 rounded-xl bg-surface-2 ring-1 ring-line-2"
                />
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
