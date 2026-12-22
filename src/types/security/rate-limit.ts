import type { Duration } from "@upstash/ratelimit";

// A named limit: `tokens` requests per sliding `window` (D-047, D-145).
export type RateLimitRule = { name: string; tokens: number; window: Duration };

export type RateLimitOutcome = { allowed: boolean; retryAfterSeconds: number };

// One key's counter in the server's memory: requests in this time slot and in the one before.
export type RateLimitCount = { slot: number; count: number; previous: number };

declare global {
  // Shared by every copy of the code in this server (memory-limiter.ts, D-305).
  var rateLimitCounts: Map<string, RateLimitCount> | undefined;
}

// One interface for the Upstash, the in-memory and the no-op limiter (D-056, D-305).
export type RateLimiter = (
  rule: RateLimitRule,
  key: string,
) => Promise<RateLimitOutcome>;
