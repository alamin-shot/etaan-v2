import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { memoryLimiter } from "@/lib/rate-limit/memory-limiter";
import { windowMs } from "@/lib/rate-limit/window-ms";
import type { RateLimitRule } from "@/types/security/rate-limit";

const MINUTE = 60_000;
const rule: RateLimitRule = { name: "test", tokens: 3, window: "1 m" };

const allowed = async (times: number, key = "1.2.3.4", used = rule) => {
  let count = 0;
  for (let i = 0; i < times; i += 1) {
    if ((await memoryLimiter(used, key)).allowed) count += 1;
  }
  return count;
};

beforeEach(() => {
  vi.useFakeTimers({ now: 1_000 * MINUTE });
  globalThis.rateLimitCounts?.clear();
});
afterEach(() => vi.useRealTimers());

describe("rate limits in the server's memory (D-305)", () => {
  it("allows the number in the rule, then says how long to wait", async () => {
    expect(await allowed(5)).toBe(3);
    vi.advanceTimersByTime(20_000);
    expect(await memoryLimiter(rule, "1.2.3.4")).toEqual({
      allowed: false,
      retryAfterSeconds: 40,
    });
  });

  it("counts every visitor and every rule apart", async () => {
    expect(await allowed(3)).toBe(3);
    expect(await allowed(3, "5.6.7.8")).toBe(3);
    expect(await allowed(3, "1.2.3.4", { ...rule, name: "other" })).toBe(3);
  });

  it("slides: the last minute still counts for its remaining share", async () => {
    await allowed(3);
    vi.advanceTimersByTime(MINUTE + 1);
    expect(await allowed(3)).toBe(1);
    vi.advanceTimersByTime(2 * MINUTE);
    expect(await allowed(5)).toBe(3);
  });

  it("never keeps more than the most keys, and forgets the longest unused", async () => {
    await allowed(3, "old");
    await allowed(3, "active");
    for (let i = 0; i < 49_999; i += 1) await memoryLimiter(rule, `ip-${i}`);
    expect(globalThis.rateLimitCounts?.size).toBe(50_000);
    expect(await allowed(1, "active")).toBe(0);
    expect(await allowed(1, "old")).toBe(1);
  });

  it("understands the window of every rule we use", () => {
    for (const { window } of Object.values(RATE_LIMITS)) {
      expect(windowMs(window)).toBeGreaterThanOrEqual(MINUTE);
    }
    expect(windowMs("10 m")).toBe(10 * MINUTE);
    expect(windowMs("1 d")).toBe(1440 * MINUTE);
  });
});
