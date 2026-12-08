import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";
import { readFileSync } from "node:fs";
import type { Plugin } from "vite";

/** Builds src/sw/sw.js into dist/sw.js with this build's id and the Pyodide version (see that file). */
function serviceWorker(): Plugin {
  return {
    name: "pypath-service-worker",
    apply: "build",
    generateBundle() {
      const config = readFileSync(fileURLToPath(new URL("./src/python/config.ts", import.meta.url)), "utf8");
      const pyodide = /PYODIDE_VERSION = "([^"]+)"/.exec(config)?.[1];
      if (!pyodide) throw new Error("serviceWorker: PYODIDE_VERSION not found in src/python/config.ts");
      const source = readFileSync(fileURLToPath(new URL("./src/sw/sw.js", import.meta.url)), "utf8")
        .replaceAll("__BUILD__", String(Date.now()))
        .replaceAll("__PYODIDE_VERSION__", pyodide);
      this.emitFile({ type: "asset", fileName: "sw.js", source });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), serviceWorker()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  worker: {
    format: "es",
  },
  build: {
    // Monaco is one big lazy-loaded chunk (~720 kB gzipped), loaded only when an editor is shown.
    chunkSizeWarningLimit: 3000,
    rolldownOptions: {
      output: {
        // Separate long-lived chunks so a content or app update doesn't re-download React or Motion.
        advancedChunks: {
          groups: [
            { name: "react", test: /node_modules[\\/](react|react-dom|react-router|scheduler)[\\/]/ },
            { name: "motion", test: /node_modules[\\/](motion|motion-dom|motion-utils|framer-motion)[\\/]/ },
            // Lesson content: one chunk, fetched when idle or when a lesson opens (not on first load).
            { name: "lessons", test: /src[\\/]content[\\/]level\d[\\/]/ },
          ],
        },
      },
    },
  },
  server: {
    port: 5173,
  },
});
