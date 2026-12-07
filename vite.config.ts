import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [react(), tailwindcss()],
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
