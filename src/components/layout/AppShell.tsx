import { Suspense, useEffect } from "react";
import { AnimatePresence } from "motion/react";
import { Route, Routes, useLocation } from "react-router";
import { NavBar, MobileTabBar } from "./NavBar";
import { PageTransition } from "./PageTransition";
import { preloadPages, routes } from "@/routes";
import { CelebrationToaster } from "@/components/game/CelebrationToaster";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import { PageError } from "@/pages/PageError";
import { SearchHost } from "@/components/search/SearchHost";
import { ShortcutsHost } from "@/components/help/ShortcutsHost";
import { UpdateToast } from "./UpdateToast";
import { focusFirstEditor, useHasEditor } from "@/components/editor/skipToEditor";

export function AppShell() {
  const location = useLocation();
  const hasEditor = useHasEditor();
  useEffect(() => preloadPages(), []);

  return (
    <>
      <div className="app-backdrop" aria-hidden="true" />
      <a
        href="#main"
        onClick={(e) => {
          // Move focus ourselves: the router owns the URL, so a plain #hash jump isn't reliable.
          e.preventDefault();
          const main = document.getElementById("main");
          main?.focus({ preventScroll: true });
          main?.scrollIntoView({ block: "start" });
        }}
        className="fixed top-3 left-3 z-50 -translate-y-20 rounded-lg bg-accent px-3 py-2 text-sm font-semibold text-[#1a1400] focus:translate-y-0"
      >
        Skip to content
      </a>
      {hasEditor && (
        <a
          href="#main"
          onClick={(e) => {
            e.preventDefault();
            focusFirstEditor();
          }}
          className="fixed top-3 left-3 z-50 -translate-y-20 rounded-lg bg-accent px-3 py-2 text-sm font-semibold text-[#1a1400] focus:translate-y-0"
        >
          Skip to the code editor
        </a>
      )}
      <NavBar />
      <main id="main" tabIndex={-1} className="relative scroll-mt-20 pb-28 outline-none md:pb-16">
        <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo({ top: 0 })}>
          <PageTransition key={location.pathname}>
            <ErrorBoundary resetKey={location.pathname} fallback={(reset, error) => <PageError error={error} onRetry={reset} />}>
              <Suspense fallback={<div className="min-h-[60vh]" />}>
                <Routes location={location}>
                  {routes.map((r) => (
                    <Route key={r.path} path={r.path} element={r.element} />
                  ))}
                </Routes>
              </Suspense>
            </ErrorBoundary>
          </PageTransition>
        </AnimatePresence>
      </main>
      <MobileTabBar />
      <CelebrationToaster />
      <SearchHost />
      <ShortcutsHost />
      <UpdateToast />
    </>
  );
}
