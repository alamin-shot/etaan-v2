import type { z } from "zod";

// Type-only import: erased at runtime, so next.config.ts (no @/ alias) can still load this file.
import type { ServerEnvInput } from "@/types/config/env";

// Rules between variables (D-056, D-062, D-226). "production" = the live site: a Vercel production
// deployment, or APP_ENV=production on our own server (D-301); "preview" = a Vercel preview, which
// may run on mocks as a demo with its store in Upstash Redis.
export function checkEnvRules(env: ServerEnvInput, ctx: z.RefinementCtx) {
  const issue = (path: string, message: string) =>
    ctx.addIssue({ code: "custom", path: [path], message });
  const production =
    env.VERCEL_ENV === "production" || env.APP_ENV === "production";
  const mock = env.MOCK_BACKEND === "true";
  const upstashSet = [
    env.UPSTASH_REDIS_REST_URL,
    env.UPSTASH_REDIS_REST_TOKEN,
  ].filter(Boolean).length;

  if (production && mock) issue("MOCK_BACKEND", "must be false in production");
  if (!mock && !env.BACKEND_API_URL) {
    issue("BACKEND_API_URL", "required when MOCK_BACKEND=false");
  }
  if (production && !mock && !env.STOREFRONT_API_KEY) {
    issue("STOREFRONT_API_KEY", "required in production (D-288)");
  }
  if ((env.MOCK_LATENCY_MIN_MS ?? 0) > (env.MOCK_LATENCY_MAX_MS ?? 0)) {
    issue("MOCK_LATENCY_MIN_MS", "must not exceed MOCK_LATENCY_MAX_MS");
  }
  // Our own server counts rate limits in its memory (D-305); Vercel's short-lived copies cannot.
  const needsUpstash = env.VERCEL_ENV === "production";
  if (upstashSet === 1 || (needsUpstash && upstashSet < 2)) {
    issue(
      "UPSTASH_REDIS_REST_URL",
      "set both Upstash variables or none (required in production on Vercel, D-056)",
    );
  }
  if (env.VERCEL_ENV === "preview" && mock && upstashSet < 2) {
    issue(
      "UPSTASH_REDIS_REST_URL",
      "set both Upstash variables: a preview on mocks keeps its mock store in Upstash (D-226)",
    );
  }
  for (const budget of [
    "OTP_DAILY_BUDGET",
    "OTP_GLOBAL_PER_HOUR",
    "OTP_EMAIL_DAILY_BUDGET",
    "OTP_EMAIL_GLOBAL_PER_HOUR",
  ] as const) {
    if (production && env[budget] === undefined) {
      issue(budget, "required in production (D-237, D-241)");
    }
  }
  for (const devOnly of [
    "MOCK_TOTP_CODE",
    "MOCK_OTP_CODE",
    "MOCK_ACCESS_TTL_S",
  ] as const) {
    if (production && env[devOnly] !== undefined) {
      issue(devOnly, "not allowed in production");
    }
  }
}
