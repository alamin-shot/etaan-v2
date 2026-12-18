import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { parseServerEnv } from "@/config/env-schema";

// D-255: an empty value counts as "not set" for every variable.
const exampleKeys = readFileSync(".env.example", "utf8")
  .split(/\r?\n/)
  .filter((line) => /^[A-Z0-9_]+=/.test(line))
  .map((line) => line.slice(0, line.indexOf("=")));

const allEmpty = Object.fromEntries(exampleKeys.map((key) => [key, ""]));

const local = {
  ...allEmpty,
  NODE_ENV: "development" as const,
  MOCK_BACKEND: "true",
  SHOP_HOST: "localhost:3000",
  ADMIN_HOST: "admin.localhost:3000",
};

describe("empty env values are not set (D-255)", () => {
  it(".env.example copied as it is, plus the required values, parses", () => {
    expect(exampleKeys.length).toBeGreaterThan(10);
    const env = parseServerEnv(local);
    expect(env.ADMIN_DEV_COOKIES).toBeUndefined();
    expect(env.OAUTH_GOOGLE_ENABLED).toBeUndefined();
    expect(env.MOCK_TOTP_CODE).toBeUndefined();
    expect(env.UPSTASH_REDIS_REST_URL).toBeUndefined();
  });

  it("an empty dev-only value is not refused in production", () => {
    const env = parseServerEnv({
      ...local,
      VERCEL_ENV: "production",
      MOCK_BACKEND: "false",
      BACKEND_API_URL: "https://api.example.com",
      UPSTASH_REDIS_REST_URL: "https://example-1234.upstash.io",
      UPSTASH_REDIS_REST_TOKEN: "example-token",
      OTP_DAILY_BUDGET: "500",
      OTP_GLOBAL_PER_HOUR: "100",
      OTP_EMAIL_DAILY_BUDGET: "2000",
      OTP_EMAIL_GLOBAL_PER_HOUR: "300",
    });
    expect(env.MOCK_TOTP_CODE).toBeUndefined();
    expect(env.MOCK_OTP_CODE).toBeUndefined();
  });

  it("a required variable left empty is still missing", () => {
    expect(() => parseServerEnv({ ...local, ADMIN_HOST: "" })).toThrow(
      /ADMIN_HOST/,
    );
    expect(() => parseServerEnv({ ...local, MOCK_BACKEND: "" })).toThrow(
      /MOCK_BACKEND/,
    );
  });

  it("a set value is still checked", () => {
    expect(() =>
      parseServerEnv({ ...local, ADMIN_DEV_COOKIES: "yes" }),
    ).toThrow(/ADMIN_DEV_COOKIES/);
  });
});
