import { defineConfig } from "@playwright/test";

const BASE_URL = "http://127.0.0.1:3917";
export default defineConfig({
  testDir: "./e2e",
  workers: 1,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  reporter: "list",
  use: {
    // biome-ignore lint/style/useNamingConvention: Playwright option name
    baseURL: BASE_URL,
    actionTimeout: 10000,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  webServer: {
    command: "pnpm --filter @acciiio/lab exec next dev --hostname 127.0.0.1 --port 3917",
    url: `${BASE_URL}/lab`,
    timeout: 150_000,
  },
});
