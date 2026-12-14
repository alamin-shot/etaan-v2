import type { Duration } from "@upstash/ratelimit";

// A named limit: `tokens` requests per sliding `window` (D-047, D-145).
export type RateLimitRule = { name: string; tokens: number; window: Duration };

export type RateLimitOutcome = { allowed: boolean; retryAfterSeconds: number };

// One interface for the Upstash and the no-op limiter (D-056).
export type RateLimiter = (
  rule: RateLimitRule,
  key: string,
) => Promise<RateLimitOutcome>;
