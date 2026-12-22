import "server-only";

import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

import type { RateLimiter } from "@/types/security/rate-limit";

const TIMEOUT_MS = 1_000;

// Upstash sliding-window limiter, one instance per rule. If Redis does not answer within 1 s, or
// answers with an error, the request is allowed (fail open): an Upstash outage never closes the shop.
export function createUpstashLimiter(url: string, token: string): RateLimiter {
  const redis = new Redis({ url, token });
  const limiters = new Map<string, Ratelimit>();
  return async (rule, key) => {
    let limiter = limiters.get(rule.name);
    if (!limiter) {
      limiter = new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(rule.tokens, rule.window),
        prefix: `rl:${rule.name}`,
        timeout: TIMEOUT_MS,
      });
      limiters.set(rule.name, limiter);
    }
    try {
      const { success, reset } = await limiter.limit(key);
      const seconds = Math.ceil((reset - Date.now()) / 1000);
      return { allowed: success, retryAfterSeconds: Math.max(0, seconds) };
    } catch {
      return { allowed: true, retryAfterSeconds: 0 };
    }
  };
}
