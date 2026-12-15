import type { DemoEnvFlags } from "@/types/config/demo";

// Demo pages (the fake mailbox, D-229) exist only on mocks and never in a Vercel production
// deployment: locally and on previews with MOCK_BACKEND=true. Everything else gets a 404.
export function isDemoEnabled(flags: DemoEnvFlags): boolean {
  return flags.MOCK_BACKEND === "true" && flags.VERCEL_ENV !== "production";
}
