// Which specs run where (playwright.config.ts).
// Staff sign-in hashes passwords (scrypt) on the server: under full load the admin specs wait on
// the same small thread pool, so they get their own project with fewer workers.
export const ADMIN_SPECS = /admin-[a-z-]+\.spec\.ts$/;

// The main flows again in Firefox, Safari's engine and on phones (plan 22 §4.9).
export const BROWSER_SPECS = /browsers-[a-z-]+\.spec\.ts$/;

export const OTHER_BROWSERS = {
  firefox: "Desktop Firefox",
  safari: "Desktop Safari",
  iphone: "iPhone 15",
  android: "Pixel 7",
} as const;

export const DEV_SPECS = [
  "dev-ui-a11y.spec.ts",
  "drawer.spec.ts",
  "mobile-width.spec.ts",
  "motion.spec.ts",
  "overlays.spec.ts",
  "sheet-swipe.spec.ts",
  "tabs-accordion.spec.ts",
  "theme.spec.ts",
];
