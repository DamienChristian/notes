import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

const projectRoot = fileURLToPath(new URL("./", import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      "@": projectRoot,
    },
  },
  test: {
    css: true,
    environment: "jsdom",
    globals: true,
    include: ["tests/unit/**/*.test.{ts,tsx}"],
    reporters: ["default"],
    restoreMocks: true,
    setupFiles: "./vitest.setup.ts",
    coverage: {
      enabled: true,
      provider: "v8",
      include: ["app/**/*.{ts,tsx}", "lib/**/*.{ts,tsx}", "components/**/*.{ts,tsx}"],
      exclude: [
        "next.config.ts",
        "postcss.config.mjs",
        "playwright.config.ts",
        "vitest.config.ts",
        "tailwind.config.*",
        "app/layout.tsx",
      ],
      reportsDirectory: "coverage/unit",
      reporter: ["text", "lcov"],
      thresholds: {
        statements: 60,
        branches: 50,
        functions: 60,
        lines: 60,
      },
    },
  },
});
