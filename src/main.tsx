import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { LayoutGroup, MotionConfig } from "motion/react";
import { AppShell } from "@/components/layout/AppShell";
import { startServiceWorker } from "@/lib/updates";
import { initAuth } from "@/store/authStore";
import "@/styles/index.css";

// Offline support, "install app" and new-version checks (production only: the dev server serves changing, unhashed files).
startServiceWorker();
// Accounts: loads Supabase only if this browser is signed in (or returning from a sign-in link).
initAuth();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      {/* reducedMotion="user": transforms and layout animations turn off when the OS asks for less motion. */}
      <MotionConfig reducedMotion="user">
        <LayoutGroup>
          <AppShell />
        </LayoutGroup>
      </MotionConfig>
    </BrowserRouter>
  </StrictMode>,
);
