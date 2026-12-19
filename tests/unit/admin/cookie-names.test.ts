import { describe, expect, it } from "vitest";

import { ADMIN_COOKIE, ADMIN_COOKIE_OPTIONS } from "@/config/admin/cookies";

// Staff cookies on the shared domain (D-269): `__Secure-` names everywhere, Path=/admin,
// Secure, SameSite=Strict; only the expiry stamp is readable by the page.
describe("staff cookies (D-269)", () => {
  it("always use the __Secure- names", () => {
    expect(ADMIN_COOKIE).toEqual({
      access: "__Secure-adm_at",
      refresh: "__Secure-adm_rt",
      expiry: "__Secure-adm_sx",
      challenge: "__Secure-adm_2fa",
    });
  });

  it("are limited to /admin, Secure and Strict, with no Domain", () => {
    for (const options of Object.values(ADMIN_COOKIE_OPTIONS)) {
      expect(options.path).toBe("/admin");
      expect(options.secure).toBe(true);
      expect(options.sameSite).toBe("strict");
      expect(options).not.toHaveProperty("domain");
    }
  });

  it("hide every token from page scripts; only the expiry stamp is readable", () => {
    expect(ADMIN_COOKIE_OPTIONS.access.httpOnly).toBe(true);
    expect(ADMIN_COOKIE_OPTIONS.refresh.httpOnly).toBe(true);
    expect(ADMIN_COOKIE_OPTIONS.challenge.httpOnly).toBe(true);
    expect(ADMIN_COOKIE_OPTIONS.expiry.httpOnly).toBe(false);
  });
});
