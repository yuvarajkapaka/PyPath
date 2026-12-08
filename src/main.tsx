import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { LayoutGroup, MotionConfig } from "motion/react";
import { AppShell } from "@/components/layout/AppShell";
import "@/styles/index.css";

// Offline support and "install app" (production only: the dev server serves changing, unhashed files).
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
}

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
