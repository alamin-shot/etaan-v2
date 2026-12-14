import "server-only";

import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

import type { RateLimiter } from "@/types/security/rate-limit";

const TIMEOUT_MS = 1_000;

// Upstash sliding-window limiter, one instance per rule. If Redis does not answer within 1 s the
// request is allowed (fail open), so an Upstash outage never takes the shop down.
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
    const { success, reset } = await limiter.limit(key);
    return {
      allowed: success,
      retryAfterSeconds: Math.max(0, Math.ceil((reset - Date.now()) / 1000)),
    };
  };
}
