import { describe, expect, it } from "vitest";

import { parseServerEnv } from "@/config/env-schema";
import { adminCookieNames } from "@/lib/admin/admin-cookie-names";

const base = {
  NODE_ENV: "development" as const,
  SHOP_HOST: "localhost:3000",
  ADMIN_HOST: "admin.localhost:3000",
  MOCK_BACKEND: "true",
};

describe("staff cookie names (D-147, D-250 Q3)", () => {
  it("production and preview always use __Host- names, even with the dev flag set", () => {
    for (const vercelEnv of ["production", "preview", "development"]) {
      const names = adminCookieNames({ devCookies: "true", vercelEnv });
      expect(names.access).toBe("__Host-adm_at");
      expect(names.refresh).toBe("__Host-adm_rt");
      expect(names.expiry).toBe("__Host-adm_sx");
      expect(names.challenge).toBe("__Host-adm_2fa");
      expect(names.secure).toBe(true);
    }
  });

  it("without the flag the names are prefixed everywhere", () => {
    expect(
      adminCookieNames({ devCookies: undefined, vercelEnv: undefined }).access,
    ).toBe("__Host-adm_at");
    expect(
      adminCookieNames({ devCookies: "false", vercelEnv: undefined }).secure,
    ).toBe(true);
  });

  it("plain names only locally with ADMIN_DEV_COOKIES=true (http://admin.localhost)", () => {
    const names = adminCookieNames({
      devCookies: "true",
      vercelEnv: undefined,
    });
    expect(names).toEqual({
      access: "adm_at",
      refresh: "adm_rt",
      expiry: "adm_sx",
      challenge: "adm_2fa",
      secure: false,
    });
  });

  it("the env check refuses ADMIN_DEV_COOKIES on any Vercel deployment", () => {
    expect(() =>
      parseServerEnv({
        ...base,
        ADMIN_DEV_COOKIES: "true",
        VERCEL_ENV: "preview",
      }),
    ).toThrow(/ADMIN_DEV_COOKIES/);
    expect(() =>
      parseServerEnv({ ...base, ADMIN_DEV_COOKIES: "true" }),
    ).not.toThrow();
  });
});
