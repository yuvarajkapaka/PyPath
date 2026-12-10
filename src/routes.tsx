import { lazy, type ReactNode } from "react";
import Landing from "@/pages/Landing";
import LearningPath from "@/pages/LearningPath";
import LessonPage from "@/pages/LessonPage";
import NotFound from "@/pages/NotFound";
import { preloadLessons } from "@/content";

// The map → lesson morph needs Landing, LearningPath and LessonPage ready instantly, so they stay in
// the main bundle. The other pages load on demand (and are preloaded once the browser is idle).
const loaders = {
  practice: () => import("@/pages/Practice"),
  challenge: () => import("@/pages/ChallengePage"),
  playground: () => import("@/pages/Playground"),
  progress: () => import("@/pages/Progress"),
  dsaMap: () => import("@/pages/dsa/DsaMap"),
  dsaStep: () => import("@/pages/dsa/DsaStepPage"),
  dsaItem: () => import("@/pages/dsa/DsaItemPage"),
  dsaPrimer: () => import("@/pages/dsa/DsaPrimerPage"),
  about: () => import("@/pages/About"),
  quickTest: () => import("@/pages/dsa/QuickTest"),
  review: () => import("@/pages/Review"),
  account: () => import("@/pages/Account"),
  authCallback: () => import("@/pages/AuthCallback"),
  resetPassword: () => import("@/pages/ResetPassword"),
};
const Practice = lazy(loaders.practice);
const ChallengePage = lazy(loaders.challenge);
const Playground = lazy(loaders.playground);
const Progress = lazy(loaders.progress);
const DsaMap = lazy(loaders.dsaMap);
const DsaStepPage = lazy(loaders.dsaStep);
const DsaItemPage = lazy(loaders.dsaItem);
const DsaPrimerPage = lazy(loaders.dsaPrimer);
const About = lazy(loaders.about);
const QuickTest = lazy(loaders.quickTest);
const Review = lazy(loaders.review);
const Account = lazy(loaders.account);
const AuthCallback = lazy(loaders.authCallback);
const ResetPassword = lazy(loaders.resetPassword);
// Dev-only page; `import.meta.env.DEV` is false in builds, so the bundler drops it.
const JudgeLab = import.meta.env.DEV ? lazy(() => import("@/pages/dsa/JudgeLab")) : () => null;

/** Fetch the on-demand pages and the lesson content in the background so later navigation never waits. */
export function preloadPages() {
  // A failed preload is fine: the page tries again (and shows a friendly error) when visited.
  const run = () => {
    Object.values(loaders).forEach((load) => load().catch(() => {}));
    preloadLessons();
  };
  if ("requestIdleCallback" in window) window.requestIdleCallback(run, { timeout: 4000 });
  else setTimeout(run, 2500);
}

export const routes: { path: string; element: ReactNode }[] = [
  { path: "/", element: <Landing /> },
  { path: "/learn", element: <LearningPath /> },
  { path: "/lesson/:lessonId", element: <LessonPage /> },
  { path: "/practice", element: <Practice /> },
  { path: "/practice/:challengeId", element: <ChallengePage /> },
  { path: "/playground", element: <Playground /> },
  { path: "/progress", element: <Progress /> },
  { path: "/review", element: <Review /> },
  { path: "/dsa", element: <DsaMap /> },
  { path: "/dsa/step/:slug", element: <DsaStepPage /> },
  { path: "/dsa/step/:slug/primer", element: <DsaPrimerPage /> },
  { path: "/dsa/p/:id", element: <DsaItemPage /> },
  { path: "/dsa/unlock", element: <QuickTest /> },
  { path: "/about", element: <About /> },
  { path: "/account", element: <Account /> },
  { path: "/auth/callback", element: <AuthCallback /> },
  { path: "/auth/reset", element: <ResetPassword /> },
  // Dev-only: try every judge mode (left out of production builds).
  ...(import.meta.env.DEV ? [{ path: "/dsa/lab", element: <JudgeLab /> }] : []),
  { path: "*", element: <NotFound /> },
];
