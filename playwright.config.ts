import { defineConfig, devices } from "@playwright/test";

import {
  ADMIN_SPECS,
  BROWSER_SPECS,
  DEV_SPECS,
  OTHER_BROWSERS,
} from "./tests/helpers/e2e-spec-groups";
import { STATISTICS_REJECTED } from "./tests/helpers/e2e-consent";
import { devURL, E2E_SERVERS, prodURL } from "./tests/helpers/e2e-servers";

// Most specs run against a fresh production build (fast, no on-demand compiling, like real users).
// Specs that open the dev-only UI preview (D-193), or tests tagged @dev-only because they use the
// dev-only x-mock-fault header, run against next dev. Servers: tests/helpers/e2e-servers.ts.
export {
  E2E_REVALIDATE_SECRET,
  REAL_URL,
  STUB_URL,
} from "./tests/helpers/e2e-servers";

const chrome = devices["Desktop Chrome"];

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  // Nothing may hang (D-276): one test, one step, the whole run. `npm run test:e2e` adds a last limit
  // around everything, server start and stop included.
  timeout: 30_000,
  globalTimeout: 30 * 60_000,
  use: {
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    storageState: STATISTICS_REJECTED,
  },
  // Every run keeps its full result (names, errors) in its own file, so no failure is ever lost.
  reporter: [
    ["list"],
    ["json", { outputFile: `playwright-report/run-${Date.now()}.json` }],
  ],
  projects: [
    {
      name: "prod",
      testIgnore: [...DEV_SPECS, ADMIN_SPECS, BROWSER_SPECS],
      grepInvert: /@dev-only/,
      use: { ...chrome, baseURL: prodURL },
    },
    {
      name: "admin",
      testMatch: ADMIN_SPECS,
      workers: 2,
      use: { ...chrome, baseURL: prodURL },
    },
    {
      name: "dev",
      testMatch: DEV_SPECS,
      // next dev is one compiling process: more parallel pages only cause timeouts.
      workers: 4,
      use: { ...chrome, baseURL: devURL },
    },
    {
      name: "dev-tagged",
      testIgnore: [...DEV_SPECS, BROWSER_SPECS],
      grep: /@dev-only/,
      use: { ...chrome, baseURL: devURL },
    },
    ...Object.entries(OTHER_BROWSERS).map(([name, device]) => ({
      name,
      testMatch: BROWSER_SPECS,
      workers: 2,
      use: { ...devices[device], baseURL: prodURL },
    })),
  ],
  webServer: E2E_SERVERS,
});
