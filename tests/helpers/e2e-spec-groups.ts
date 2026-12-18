// Which specs run where (playwright.config.ts).
// Staff sign-in hashes passwords (scrypt) on the server: under full load the admin specs wait on
// the same small thread pool, so they get their own project with fewer workers.
export const ADMIN_SPECS = /admin-[a-z-]+\.spec\.ts$/;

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
