import { describe, expect, it } from "vitest";

import { parseServerEnv } from "@/config/env-schema";

const base = {
  NODE_ENV: "test" as const,
  MOCK_BACKEND: "true",
  SHOP_HOST: "localhost:3000",
};

describe("server env rules", () => {
  it("treats empty mock knobs as unset and parses numbers", () => {
    const env = parseServerEnv({
      ...base,
      MOCK_LATENCY_MIN_MS: "",
      MOCK_LATENCY_MAX_MS: "300",
      MOCK_FAULT_RATE: "0.1",
    });
    expect(env).toMatchObject({
      MOCK_LATENCY_MAX_MS: 300,
      MOCK_FAULT_RATE: 0.1,
    });
    expect(env.MOCK_LATENCY_MIN_MS).toBeUndefined();
  });

  it("rejects bad mock knobs", () => {
    expect(() => parseServerEnv({ ...base, MOCK_FAULT_RATE: "2" })).toThrow();
    expect(() =>
      parseServerEnv({
        ...base,
        MOCK_LATENCY_MIN_MS: "500",
        MOCK_LATENCY_MAX_MS: "100",
      }),
    ).toThrow();
    expect(() => parseServerEnv({ ...base, MOCK_NOW: "yesterday" })).toThrow();
  });

  it("needs both Upstash variables, and needs them in production (D-056)", () => {
    expect(() =>
      parseServerEnv({
        ...base,
        UPSTASH_REDIS_REST_URL: "https://x.upstash.io",
      }),
    ).toThrow(/Upstash/);
    const prod = {
      ...base,
      MOCK_BACKEND: "false",
      BACKEND_API_URL: "https://api.example.com",
      STOREFRONT_API_KEY: "k".repeat(32),
      VERCEL_ENV: "production",
      OTP_DAILY_BUDGET: "500",
      OTP_GLOBAL_PER_HOUR: "60",
      OTP_EMAIL_DAILY_BUDGET: "2000",
      OTP_EMAIL_GLOBAL_PER_HOUR: "300",
    };
    expect(() => parseServerEnv(prod)).toThrow(/Upstash/);
    expect(() =>
      parseServerEnv({
        ...prod,
        UPSTASH_REDIS_REST_URL: "https://x.upstash.io",
        UPSTASH_REDIS_REST_TOKEN: "t",
      }),
    ).not.toThrow();
    expect(() => parseServerEnv({ ...prod, STOREFRONT_API_KEY: "" })).toThrow(
      /STOREFRONT_API_KEY: required in production/,
    );
  });

  it("still refuses mocks in production (§11.7)", () => {
    expect(() => parseServerEnv({ ...base, VERCEL_ENV: "production" })).toThrow(
      /MOCK_BACKEND/,
    );
  });
});
