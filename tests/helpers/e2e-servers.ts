import { httpsFrontOf } from "./e2e-https";

// Servers the e2e run starts (playwright.config.ts). The production server is always our own
// fresh build; the others reuse it. Next allows one next dev per folder, so a running one is
// reused: set PLAYWRIGHT_DEV_PORT to its port.
export const PROD_PORT = 3100;
export const DEV_PORT = Number(process.env.PLAYWRIGHT_DEV_PORT ?? 3101);
const STUB_PORT = 3102;
const REAL_PORT = 3103;
// Admin specs that save demo edits (bulk actions): own mock store, wiped at the start of each
// run, so their changes never reach the shop specs (D-261).
const ADMIN_DATA_PORT = 3104;
const ADMIN_DATA_STORE = ".mock-store/e2e-admin";
// The shop specs' server and the test-only next dev have their own wiped stores too, so products
// added by hand in a local dev server never reach a test (user request after plan 20 A).
const PROD_STORE = ".mock-store/e2e-prod";
const DEV_STORE = ".mock-store/e2e-dev";
// Everything the admin-data server prints, for the "no bailout logged" checks (plan 19).
export const ADMIN_DATA_LOG = ".mock-store/e2e-admin.log";

export const prodURL = `http://localhost:${PROD_PORT}`;
export const devURL = `http://localhost:${DEV_PORT}`;
export const STUB_URL = `http://localhost:${STUB_PORT}`;
export const REAL_URL = `http://localhost:${REAL_PORT}`;
export const ADMIN_DATA_URL = `http://localhost:${ADMIN_DATA_PORT}`;

// Google/Facebook are off by default (D-245): the tests switch them on, with each server's own
// host as SHOP_HOST.
// A made-up ID: the banner and events are tested without ever reaching Google (analytics.spec.ts).
export const E2E_GA_ID = "G-E2ETEST000";

// MOCK_BACKEND: never the real backend, whatever .env.local says (D-296).
const envFor = (port: number) => ({
  MOCK_BACKEND: "true",
  SHOP_HOST: `localhost:${port}`,
  NEXT_PUBLIC_GA_ID: E2E_GA_ID,
  CUSTOMER_SIGN_IN: "true",
  OAUTH_GOOGLE_ENABLED: "true",
  OAUTH_FACEBOOK_ENABLED: "true",
  // Off, whatever .env.local says; the server with the stub turns them on (D-312).
  ADMIN_MODULES: "",
});

// The first server also builds; the others answer within seconds.
const START_LIMIT = 60_000;

const wipe = (store: string) =>
  `node -e "require('fs').rmSync('${store}',{recursive:true,force:true})"`;

export const E2E_SERVERS = [
  {
    command: `${wipe(PROD_STORE)} && npm run build && npx next start --port ${PROD_PORT}`,
    url: `${prodURL}/`,
    reuseExistingServer: false,
    env: { ...envFor(PROD_PORT), MOCK_STORE_DIR: PROD_STORE },
    timeout: 600_000,
  },
  {
    command: `node tests/stubs/stub-backend.mjs ${STUB_PORT} ${prodURL}`,
    url: `${STUB_URL}/catalog/product-index`,
    reuseExistingServer: false,
    timeout: START_LIMIT,
  },
  {
    command: `npx next start --port ${REAL_PORT}`,
    url: `${REAL_URL}/robots.txt`,
    reuseExistingServer: false,
    env: {
      ...envFor(REAL_PORT),
      MOCK_BACKEND: "false",
      BACKEND_API_URL: STUB_URL,
      // The admin's new parts are on only here, with the stub's answers (D-312).
      ADMIN_MODULES: "all, promoTools, brand, stockTools, bannerVideo",
    },
    timeout: START_LIMIT,
  },
  {
    command: `${wipe(ADMIN_DATA_STORE)} && node tests/stubs/logged-server.mjs ${ADMIN_DATA_LOG} npx next start --port ${ADMIN_DATA_PORT}`,
    url: `${ADMIN_DATA_URL}/robots.txt`,
    reuseExistingServer: false,
    env: { ...envFor(ADMIN_DATA_PORT), MOCK_STORE_DIR: ADMIN_DATA_STORE },
    timeout: START_LIMIT,
  },
  {
    command: `${wipe(DEV_STORE)} && npx next dev --port ${DEV_PORT}`,
    url: `${devURL}/dev/ui`,
    reuseExistingServer: true,
    // As at launch: customer sign-in closed (sign-in-closed.spec.ts, D-293).
    env: {
      ...envFor(DEV_PORT),
      CUSTOMER_SIGN_IN: "false",
      MOCK_STORE_DIR: DEV_STORE,
    },
    timeout: 180_000,
  },
  ...httpsFrontOf(PROD_PORT),
];
