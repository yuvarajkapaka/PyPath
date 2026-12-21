import { defineConfig, mergeConfig } from "vitest/config";
import viteConfig from "./vite.config.ts";

// Unit tests for the app's own logic (progress merge, cloud sync, reviews, unlocking).
// Content is checked separately by `npm run verify` and the check:* scripts.
export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      include: ["src/**/*.test.ts"],
      environment: "node",
      setupFiles: ["src/test/setup.ts"],
      restoreMocks: true,
    },
  }),
);
