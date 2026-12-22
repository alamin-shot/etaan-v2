import "server-only";

import { RATE_LIMIT_MAX_KEYS } from "@/constants/security/rate-limit-memory";
import { windowMs } from "@/lib/rate-limit/window-ms";
import type { RateLimiter } from "@/types/security/rate-limit";

// Next.js may load this file more than once in one server (pages, proxy): they share one memory.
const counts = (globalThis.rateLimitCounts ??= new Map());

// Counts in this server's own memory (D-305): the same sliding window as Upstash (this window's
// requests plus the still-counting share of the last one). Right only while the site is ONE process;
// a restart starts from zero. The most recently used keys stay, so memory has a fixed upper limit.
export const memoryLimiter: RateLimiter = async (rule, key) => {
  const now = Date.now();
  const size = windowMs(rule.window);
  const slot = Math.floor(now / size);
  const id = `${rule.name}:${key}`;
  const last = counts.get(id);
  const count = last?.slot === slot ? last.count : 0;
  const previous =
    last?.slot === slot
      ? last.previous
      : last?.slot === slot - 1
        ? last.count
        : 0;
  const share = 1 - (now % size) / size;
  const allowed = Math.floor(previous * share) + count < rule.tokens;

  counts.delete(id);
  counts.set(id, { slot, previous, count: allowed ? count + 1 : count });
  if (counts.size > RATE_LIMIT_MAX_KEYS) {
    const [oldest = id] = counts.keys();
    counts.delete(oldest);
  }
  const wait = Math.ceil(((slot + 1) * size - now) / 1000);
  return { allowed, retryAfterSeconds: wait };
};
