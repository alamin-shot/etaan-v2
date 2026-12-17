import { afterEach, describe, expect, it, vi } from "vitest";

import { serverEnvSchema } from "@/config/env-schema";
import { adminCookieNames } from "@/lib/admin/admin-cookie-names";
import { isDemoEnabled } from "@/lib/demo/is-demo-enabled";

// The Vercel preview demo (D-254): main deploys as Preview on mocks, with the admin on its own
// domain. Production keeps refusing mocks, the demo panel and the fixed 2FA code.
const preview = {
  NODE_ENV: "production" as const,
  VERCEL_ENV: "preview",
  MOCK_BACKEND: "true",
  SHOP_HOST: "etaan-shop-demo.vercel.app",
  ADMIN_HOST: "etaan-admin-demo.vercel.app",
  NEXT_PUBLIC_SITE_URL: "https://etaan-shop-demo.vercel.app",
  UPSTASH_REDIS_REST_URL: "https://example-1234.upstash.io",
  UPSTASH_REDIS_REST_TOKEN: "example-token",
  MOCK_TOTP_CODE: "246810",
  MOCK_OTP_CODE: "123456",
};

const issuesOf = (source: Record<string, string>) => {
  const result = serverEnvSchema.safeParse(source);
  return result.success ? [] : result.error.issues.map((i) => i.path[0]);
};

describe("admin on a Vercel preview with mocks (D-254)", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it("the preview demo env is valid: mocks, fixed codes, Upstash", () => {
    expect(issuesOf(preview)).toEqual([]);
  });

  it("a preview on mocks needs Upstash (the mock store, D-226)", () => {
    const { UPSTASH_REDIS_REST_URL, ...rest } = preview;
    expect(UPSTASH_REDIS_REST_URL).toBeTruthy();
    expect(issuesOf(rest)).toContain("UPSTASH_REDIS_REST_URL");
  });

  it("plain cookie names are refused on a preview", () => {
    expect(issuesOf({ ...preview, ADMIN_DEV_COOKIES: "true" })).toContain(
      "ADMIN_DEV_COOKIES",
    );
    const names = adminCookieNames({
      devCookies: "true",
      vercelEnv: "preview",
    });
    expect(names.access).toBe("__Host-adm_at");
    expect(names.secure).toBe(true);
  });

  it("the demo panel is on for a preview on mocks, off in production", () => {
    expect(isDemoEnabled({ MOCK_BACKEND: "true", VERCEL_ENV: "preview" })).toBe(
      true,
    );
    expect(
      isDemoEnabled({ MOCK_BACKEND: "true", VERCEL_ENV: "production" }),
    ).toBe(false);
  });

  it("production refuses mocks and the fixed codes", () => {
    const issues = issuesOf({ ...preview, VERCEL_ENV: "production" });
    expect(issues).toContain("MOCK_BACKEND");
    expect(issues).toContain("MOCK_TOTP_CODE");
    expect(issues).toContain("MOCK_OTP_CODE");
  });

  it("ADMIN_HOST matches exactly: the shop domain and look-alikes stay shop", async () => {
    vi.stubEnv("ADMIN_HOST", preview.ADMIN_HOST);
    vi.resetModules();
    const { isAdminHost } = await import("@/config/hosts");
    expect(isAdminHost("etaan-admin-demo.vercel.app")).toBe(true);
    expect(isAdminHost("ETAAN-ADMIN-DEMO.vercel.app")).toBe(true);
    expect(isAdminHost("etaan-shop-demo.vercel.app")).toBe(false);
    expect(isAdminHost("x.etaan-admin-demo.vercel.app")).toBe(false);
    expect(isAdminHost("etaan-admin-demo.vercel.app.evil.test")).toBe(false);
    expect(isAdminHost(null)).toBe(false);
  });
});
