import { expect, it, vi } from "vitest";

import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { createUpstashLimiter } from "@/lib/rate-limit/upstash-limiter";

vi.mock("@upstash/ratelimit", () => ({
  Ratelimit: class {
    static slidingWindow = () => null;
    limit = () => Promise.reject(new Error("quota exceeded"));
  },
}));

it("an error from Upstash lets the request through instead of closing the shop", async () => {
  const limit = createUpstashLimiter("https://x.upstash.io", "t");
  await expect(limit(RATE_LIMITS.search, "1.2.3.4")).resolves.toEqual({
    allowed: true,
    retryAfterSeconds: 0,
  });
});
