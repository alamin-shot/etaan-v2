import { describe, expect, it } from "vitest";

import { DISALLOWED_PATHS } from "@/config/seo/robots-rules";
import { safeAdminReturnTo } from "@/lib/admin/safe-admin-return-to";

// After signing in, staff only ever go back to an admin page (D-269).
describe("safeAdminReturnTo", () => {
  it("keeps admin pages with their query", () => {
    expect(safeAdminReturnTo("/admin")).toBe("/admin");
    expect(safeAdminReturnTo("/admin?range=30d")).toBe("/admin?range=30d");
    expect(safeAdminReturnTo("/admin/products?page=2")).toBe(
      "/admin/products?page=2",
    );
  });

  it("sends shop pages, look-alikes, handler addresses and other sites to the overview", () => {
    for (const value of [
      "/",
      "/cart",
      "/administrator",
      "/admin/session/renew?returnTo=%2Fadmin",
      "//evil.test/admin",
      "https://evil.test/admin",
      null,
      "",
    ]) {
      expect(safeAdminReturnTo(value)).toBe("/admin");
    }
  });

  it("robots.txt keeps crawlers out of /admin", () => {
    expect(DISALLOWED_PATHS).toContain("/admin");
  });
});
