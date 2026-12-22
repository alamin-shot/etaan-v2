import { describe, expect, it } from "vitest";

import { parseServerEnv } from "@/config/env-schema";

// One case per environment (D-062 as amended by D-226).
const shop = {
  NODE_ENV: "production" as const,
  SHOP_HOST: "shop.example.com",
};
const upstash = {
  UPSTASH_REDIS_REST_URL: "https://x.upstash.io",
  UPSTASH_REDIS_REST_TOKEN: "t",
};
const smsBudget = { OTP_DAILY_BUDGET: "500", OTP_GLOBAL_PER_HOUR: "60" };
const emailBudget = {
  OTP_EMAIL_DAILY_BUDGET: "2000",
  OTP_EMAIL_GLOBAL_PER_HOUR: "300",
};
const otpBudget = { ...smsBudget, ...emailBudget };
const real = {
  MOCK_BACKEND: "false",
  BACKEND_API_URL: "https://api.example.com",
  STOREFRONT_API_KEY: "k".repeat(32),
};

describe("environments", () => {
  it("local: mocks without Upstash (file store, no-op limiter)", () => {
    expect(() =>
      parseServerEnv({ ...shop, MOCK_BACKEND: "true" }),
    ).not.toThrow();
  });

  it("local: dev-only mock knobs are allowed", () => {
    const env = parseServerEnv({
      ...shop,
      MOCK_BACKEND: "true",
      MOCK_OTP_CODE: "123456",
      MOCK_ACCESS_TTL_S: "60",
    });
    expect(env.MOCK_ACCESS_TTL_S).toBe(60);
    expect(() =>
      parseServerEnv({ ...shop, MOCK_BACKEND: "true", MOCK_OTP_CODE: "12ab" }),
    ).toThrow(/MOCK_OTP_CODE/);
  });

  it("preview on mocks needs Upstash for its mock store", () => {
    const preview = { ...shop, MOCK_BACKEND: "true", VERCEL_ENV: "preview" };
    expect(() => parseServerEnv(preview)).toThrow(/mock store in Upstash/);
    expect(() => parseServerEnv({ ...preview, ...upstash })).not.toThrow();
  });

  it("preview on mocks may use the demo OTP code", () => {
    expect(() =>
      parseServerEnv({
        ...shop,
        ...upstash,
        MOCK_BACKEND: "true",
        VERCEL_ENV: "preview",
        MOCK_OTP_CODE: "123456",
      }),
    ).not.toThrow();
  });

  it("preview on the real backend does not need Upstash", () => {
    expect(() =>
      parseServerEnv({ ...shop, ...real, VERCEL_ENV: "preview" }),
    ).not.toThrow();
  });

  it("production refuses mocks, even with Upstash", () => {
    expect(() =>
      parseServerEnv({
        ...shop,
        ...upstash,
        MOCK_BACKEND: "true",
        VERCEL_ENV: "production",
      }),
    ).toThrow(/MOCK_BACKEND: must be false in production/);
  });

  it("production needs Upstash and refuses dev-only knobs", () => {
    const prod = { ...shop, ...real, ...otpBudget, VERCEL_ENV: "production" };
    expect(() => parseServerEnv(prod)).toThrow(/Upstash/);
    expect(() => parseServerEnv({ ...prod, ...upstash })).not.toThrow();
    expect(() =>
      parseServerEnv({ ...prod, ...upstash, MOCK_ACCESS_TTL_S: "60" }),
    ).toThrow(/MOCK_ACCESS_TTL_S: not allowed in production/);
  });

  it("production needs the SMS and email caps; elsewhere optional (D-237, D-241)", () => {
    const prod = { ...shop, ...real, ...upstash, VERCEL_ENV: "production" };
    const fails = (env: object) => () => parseServerEnv({ ...prod, ...env });
    expect(fails(emailBudget)).toThrow(/DAILY_BUDGET.*GLOBAL_PER_HOUR/);
    expect(fails(smsBudget)).toThrow(/EMAIL_DAILY_BUDGET.*EMAIL_GLOBAL/);
    expect(() => parseServerEnv({ ...prod, ...otpBudget })).not.toThrow();
    expect(() => parseServerEnv({ ...shop, ...real })).not.toThrow();
  });
});
