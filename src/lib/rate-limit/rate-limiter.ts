import "server-only";

import { env } from "@/config/env";
import { createUpstashLimiter } from "@/lib/rate-limit/upstash-limiter";
import { noopLimiter } from "@/lib/rate-limit/noop-limiter";
import type { RateLimiter } from "@/types/security/rate-limit";

// Chosen by the presence of the Upstash env vars, never by MOCK_BACKEND (D-056). A production
// deployment without them fails at startup (env-schema.ts, D-062).
export const rateLimit: RateLimiter =
  env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN
    ? createUpstashLimiter(
        env.UPSTASH_REDIS_REST_URL,
        env.UPSTASH_REDIS_REST_TOKEN,
      )
    : noopLimiter;
