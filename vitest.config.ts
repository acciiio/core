import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

import { fileURLToPath } from "node:url";

export default defineConfig({
  optimizeDeps: {
    entries: ["packages/*/tests/*.test.tsx", "packages/ui/src/**/*.{ts,tsx}"],
    include: [
      "@testing-library/react",
      "@testing-library/user-event",
      "react/jsx-runtime",
      "react-dom/client",
    ],
  },
  resolve: {
    alias: {
      "@acciiio/utils": fileURLToPath(new URL("./packages/utils/src", import.meta.url)),
      "@acciiio/hooks": fileURLToPath(new URL("./packages/hooks/src", import.meta.url)),
    },
  },
  test: {
    testTimeout: 10000,
    projects: [
      { extends: true, test: { name: "utils", include: ["packages/utils/tests/*.test.ts"] } },
      {
        extends: true,
        test: {
          name: "browser",
          include: ["packages/{hooks,ui}/tests/*.test.tsx"],
          setupFiles: ["./tests/setup.ts"],
          browser: {
            enabled: true,
            provider: playwright(),
            headless: true,
            instances: [{ browser: "chromium" }],
            screenshotFailures: false,
          },
        },
      },
    ],
    coverage: {
      provider: "v8",
      reportOnFailure: true,
      thresholds: {
        lines: 95,
        statements: 95,
        branches: 90,
        functions: 95,
        "packages/utils/src/**": { 100: true },
        "packages/hooks/src/**": { 100: true },
        "packages/ui/src/**": { lines: 95, statements: 95, branches: 90, functions: 95 },
      },
      include: ["packages/*/src/**/*.{ts,tsx}"],
      reporter: ["text", "html", "json-summary"],
    },
  },
});
