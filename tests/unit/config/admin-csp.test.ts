import { describe, expect, it } from "vitest";

import { adminContentSecurityPolicy } from "@/config/next/admin-csp";
import { adminHeaders } from "@/config/next/admin-headers";

describe("admin CSP (D-147, plan 16 §7)", () => {
  it("allows our own origin only: no third-party hosts, no eval outside dev", () => {
    expect(adminContentSecurityPolicy).not.toMatch(/https?:/);
    expect(adminContentSecurityPolicy).not.toContain("unsafe-eval");
    expect(adminContentSecurityPolicy).toContain("frame-ancestors 'none'");
    expect(adminContentSecurityPolicy).toContain("form-action 'self'");
  });

  it("is the only CSP on the admin host, with noindex and no-store", () => {
    const csp = adminHeaders.filter(
      ({ key }) => key === "Content-Security-Policy",
    );
    expect(csp).toEqual([
      { key: "Content-Security-Policy", value: adminContentSecurityPolicy },
    ]);
    expect(adminHeaders).toContainEqual({
      key: "X-Robots-Tag",
      value: "noindex, nofollow",
    });
    expect(adminHeaders).toContainEqual({
      key: "Cache-Control",
      value: "no-store",
    });
  });
});
