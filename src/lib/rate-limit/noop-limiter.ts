import type { RateLimiter } from "@/types/security/rate-limit";

// Local development without Upstash: everything is allowed (D-047, D-056).
export const noopLimiter: RateLimiter = async () => ({
  allowed: true,
  retryAfterSeconds: 0,
});
