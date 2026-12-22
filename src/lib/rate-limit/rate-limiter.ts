import "server-only";

import { env } from "@/config/env";
import { memoryLimiter } from "@/lib/rate-limit/memory-limiter";
import { noopLimiter } from "@/lib/rate-limit/noop-limiter";
import { createUpstashLimiter } from "@/lib/rate-limit/upstash-limiter";
import type { RateLimiter } from "@/types/security/rate-limit";

const withoutUpstash =
  env.APP_ENV === "production" ? memoryLimiter : noopLimiter;

// Upstash when its env vars are set; otherwise the live site on our own server counts in memory
// (D-305), and local runs have no limits (D-056).
export const rateLimit: RateLimiter =
  env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN
    ? createUpstashLimiter(
        env.UPSTASH_REDIS_REST_URL,
        env.UPSTASH_REDIS_REST_TOKEN,
      )
    : withoutUpstash;
