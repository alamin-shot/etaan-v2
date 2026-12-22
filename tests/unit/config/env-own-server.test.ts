import { describe, expect, it } from "vitest";

import { parseServerEnv } from "@/config/env-schema";

// The live site on our own server: APP_ENV=production, no VERCEL_ENV (D-301).
const live = {
  NODE_ENV: "production" as const,
  SHOP_HOST: "shop.example.com",
  APP_ENV: "production",
  MOCK_BACKEND: "false",
  BACKEND_API_URL: "http://127.0.0.1:4600/api",
  STOREFRONT_API_KEY: "k".repeat(32),
  UPSTASH_REDIS_REST_URL: "https://x.upstash.io",
  UPSTASH_REDIS_REST_TOKEN: "t",
  OTP_DAILY_BUDGET: "500",
  OTP_GLOBAL_PER_HOUR: "60",
  OTP_EMAIL_DAILY_BUDGET: "2000",
  OTP_EMAIL_GLOBAL_PER_HOUR: "300",
};
const start = (changes: object) => () =>
  parseServerEnv({ ...live, ...changes });

describe("the live site on our own server", () => {
  it("starts with the backend on the same machine", () => {
    expect(start({})).not.toThrow();
  });

  it("refuses mocks, a missing key and missing limits, like Vercel production", () => {
    expect(start({ OTP_DAILY_BUDGET: "" })).toThrow(/OTP_DAILY_BUDGET/);
    expect(start({ MOCK_BACKEND: "true" })).toThrow(/MOCK_BACKEND/);
    expect(start({ STOREFRONT_API_KEY: "" })).toThrow(/STOREFRONT_API_KEY/);
    expect(start({ UPSTASH_REDIS_REST_URL: "" })).toThrow(/Upstash/);
  });

  it("accepts only production as a value", () => {
    expect(start({ APP_ENV: "prod" })).toThrow(/APP_ENV/);
  });
});
