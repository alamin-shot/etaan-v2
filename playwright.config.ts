import { defineConfig, devices } from "@playwright/test";

import { ADMIN_SPECS, DEV_SPECS } from "./tests/helpers/e2e-spec-groups";

// Most specs run against a fresh production build (fast, no on-demand compiling, like real users).
// Specs that open the dev-only UI preview (D-193), or tests tagged @dev-only because they use the
// dev-only x-mock-fault header, run against next dev. The production server is always our own
// fresh build (the revalidate checks need its test secret). Next allows one next dev per folder, so
// a running one is reused: set PLAYWRIGHT_DEV_PORT to its port. Dev specs need no special env.
const PROD_PORT = 3100;
const DEV_PORT = Number(process.env.PLAYWRIGHT_DEV_PORT ?? 3101);

// The same build again, but against a stub "real" backend (tests/stubs, D-219).
const STUB_PORT = 3102;
const REAL_PORT = 3103;
export const STUB_URL = `http://localhost:${STUB_PORT}`;
export const REAL_URL = `http://localhost:${REAL_PORT}`;

export const E2E_REVALIDATE_SECRET = "e2e-only-revalidate-secret-0123456789";

const chrome = devices["Desktop Chrome"];
const prodURL = `http://localhost:${PROD_PORT}`;
const devURL = `http://localhost:${DEV_PORT}`;
// Test-only secret for the signed /api/revalidate checks (never a real one). Google/Facebook are
// off by default (D-245): the tests switch them on, with each server's own host as SHOP_HOST.
const envFor = (port: number) => ({
  REVALIDATE_SECRET: E2E_REVALIDATE_SECRET,
  SHOP_HOST: `localhost:${port}`,
  OAUTH_GOOGLE_ENABLED: "true",
  OAUTH_FACEBOOK_ENABLED: "true",
});

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  // Every run keeps its full result (names, errors) in its own file, so no failure is ever lost.
  reporter: [
    ["list"],
    ["json", { outputFile: `playwright-report/run-${Date.now()}.json` }],
  ],
  projects: [
    {
      name: "prod",
      testIgnore: [...DEV_SPECS, ADMIN_SPECS],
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
      testIgnore: DEV_SPECS,
      grep: /@dev-only/,
      use: { ...chrome, baseURL: devURL },
    },
  ],
  webServer: [
    {
      command: `npm run build && npx next start --port ${PROD_PORT}`,
      url: `${prodURL}/`,
      reuseExistingServer: false,
      env: envFor(PROD_PORT),
      timeout: 600_000,
    },
    {
      command: `node tests/stubs/stub-backend.mjs ${STUB_PORT} ${prodURL}`,
      url: `${STUB_URL}/catalog/product-index`,
      reuseExistingServer: false,
    },
    {
      command: `npx next start --port ${REAL_PORT}`,
      url: `${REAL_URL}/robots.txt`,
      reuseExistingServer: false,
      env: {
        ...envFor(REAL_PORT),
        MOCK_BACKEND: "false",
        BACKEND_API_URL: STUB_URL,
      },
    },
    {
      command: `npx next dev --port ${DEV_PORT}`,
      url: `${devURL}/dev/ui`,
      reuseExistingServer: true,
      env: envFor(DEV_PORT),
      timeout: 180_000,
    },
  ],
});
