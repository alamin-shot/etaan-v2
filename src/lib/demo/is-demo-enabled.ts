import type { DemoEnvFlags } from "@/types/config/demo";

const fromEnv = (): DemoEnvFlags => ({
  MOCK_BACKEND: process.env.MOCK_BACKEND,
  VERCEL_ENV: process.env.VERCEL_ENV,
  APP_ENV: process.env.APP_ENV,
});

// Demo pages (the fake mailbox, D-229) exist only on mocks and never on the live site (a Vercel
// production deployment, or APP_ENV=production on our own server, D-301): locally and on previews
// with MOCK_BACKEND=true. Everything else gets a 404.
export function isDemoEnabled(flags: DemoEnvFlags = fromEnv()): boolean {
  return (
    flags.MOCK_BACKEND === "true" &&
    flags.VERCEL_ENV !== "production" &&
    flags.APP_ENV !== "production"
  );
}
