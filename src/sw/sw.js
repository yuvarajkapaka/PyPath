/*
 * PyPath service worker (offline support). Built into dist/sw.js by the `serviceWorker` plugin in
 * vite.config.ts, which fills in __BUILD__ and __PYODIDE_VERSION__. Not used by the dev server.
 *
 * - Pages: network first, so a deploy shows up straight away; offline, the cached app shell is served.
 * - /assets/* (hashed file names, never change): cache first, filled as the app loads them. The app
 *   preloads every page when idle, so one visit is enough to make most of the app work offline.
 * - Pyodide from the CDN (~12 MB, versioned URL): cache first, kept across app updates.
 */
const BUILD = "__BUILD__";
const PYODIDE_PREFIX = "https://cdn.jsdelivr.net/pyodide/v__PYODIDE_VERSION__/";
const SHELL = `pypath-shell-${BUILD}`;
const ASSETS = `pypath-assets-${BUILD}`;
const PYODIDE = "pypath-pyodide-v__PYODIDE_VERSION__";
/** Asset caches from this many builds are kept, so a tab still running the previous build can lazy-load its chunks. */
const KEEP_ASSET_BUILDS = 2;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(SHELL)
      .then((c) => c.addAll(["/", "/theme-init.js", "/manifest.webmanifest", "/favicon.svg", "/icons/icon-192.png"]))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      const assetBuilds = names
        .filter((n) => n.startsWith("pypath-assets-"))
        .sort((a, b) => Number(b.slice(14)) - Number(a.slice(14)))
        .slice(KEEP_ASSET_BUILDS);
      const stale = names.filter(
        (n) =>
          (n.startsWith("pypath-shell-") && n !== SHELL) ||
          (n.startsWith("pypath-pyodide-") && n !== PYODIDE) ||
          assetBuilds.includes(n),
      );
      await Promise.all(stale.map((n) => caches.delete(n)));
      await self.clients.claim();
    })(),
  );
});

/** Cloudflare Pages answers unknown paths with index.html (200): never store that as a script or style. */
function cacheable(req, res) {
  if (!res || !res.ok || res.type === "opaque") return false;
  const type = res.headers.get("content-type") || "";
  return !(type.includes("text/html") && !req.url.endsWith(".html"));
}

async function cacheFirst(req, cacheName) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (cacheable(req, res)) cache.put(req, res.clone()).catch(() => {});
  return res;
}

async function page(req) {
  const cache = await caches.open(SHELL);
  try {
    const res = await fetch(req);
    if (res.ok && (res.headers.get("content-type") || "").includes("text/html")) cache.put("/", res.clone()).catch(() => {});
    return res;
  } catch (err) {
    const hit = await cache.match("/");
    if (hit) return hit;
    throw err;
  }
}

async function staleWhileRevalidate(req) {
  const cache = await caches.open(SHELL);
  const hit = await cache.match(req);
  const fresh = fetch(req)
    .then((res) => {
      if (cacheable(req, res)) cache.put(req, res.clone()).catch(() => {});
      return res;
    })
    .catch(() => hit);
  return hit || fresh;
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  if (url.href.startsWith(PYODIDE_PREFIX)) {
    event.respondWith(cacheFirst(req, PYODIDE));
    return;
  }
  if (url.origin !== self.location.origin) return;
  if (req.mode === "navigate") {
    event.respondWith(page(req));
    return;
  }
  if (url.pathname.startsWith("/assets/")) {
    event.respondWith(cacheFirst(req, ASSETS));
    return;
  }
  if (url.pathname === "/sw.js") return;
  event.respondWith(staleWhileRevalidate(req));
});
