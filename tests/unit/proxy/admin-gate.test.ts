import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";

import { adminGate } from "@/lib/proxy/admin-gate";
import { isAdminIpAllowed } from "@/lib/proxy/admin-ip-allowed";
import { adminProxy } from "@/lib/proxy/admin-proxy";

const SITE = "http://localhost";
const visit = (path: string, cookie = "", extra: Record<string, string> = {}) =>
  new NextRequest(`${SITE}${path}`, {
    headers: { ...(cookie && { cookie }), ...extra },
  });
const locationOf = (path: string, cookie?: string) =>
  adminGate(visit(path, cookie))?.headers.get("location") ?? null;
const fromOtherSite = {
  "sec-fetch-site": "cross-site",
  "sec-fetch-mode": "navigate",
  "sec-fetch-dest": "document",
};

describe("admin proxy gate (D-149 layer 1, D-269)", () => {
  it("signed out → /admin/login with returnTo; with a stamp → renew first", () => {
    expect(locationOf("/admin?range=30d")).toBe(
      `${SITE}/admin/login?returnTo=%2Fadmin%3Frange%3D30d`,
    );
    expect(locationOf("/admin", "__Secure-adm_sx=1")).toBe(
      `${SITE}/admin/api/auth/refresh?returnTo=%2Fadmin`,
    );
  });

  it("signed in: console pages pass, sign-in pages go to returnTo or the overview", () => {
    expect(adminGate(visit("/admin", "__Secure-adm_at=x"))).toBeNull();
    expect(locationOf("/admin/login", "__Secure-adm_at=x")).toBe(
      `${SITE}/admin`,
    );
    expect(
      locationOf(
        "/admin/login?returnTo=%2Fadmin%2Fproducts",
        "__Secure-adm_at=x",
      ),
    ).toBe(`${SITE}/admin/products`);
    expect(
      locationOf("/admin/login?returnTo=%2Fcart", "__Secure-adm_at=x"),
    ).toBe(`${SITE}/admin`);
  });

  it("/admin/login/2fa needs a pending sign-in", () => {
    expect(locationOf("/admin/login/2fa")).toBe(`${SITE}/admin/login`);
    expect(
      adminGate(visit("/admin/login/2fa", "__Secure-adm_2fa=c")),
    ).toBeNull();
  });

  it("old names do nothing: only the __Secure- cookies count", () => {
    expect(locationOf("/admin", "__Host-adm_at=x; adm_at=x")).toBe(
      `${SITE}/admin/login`,
    );
  });

  it("a link opened from another site gets one same-site reload, not the sign-in page", async () => {
    const res = adminGate(visit("/admin/products", "", fromOtherSite));
    expect(res?.status).toBe(200);
    expect(await res?.text()).toContain('http-equiv="refresh"');
    const again = { ...fromOtherSite, "sec-fetch-site": "same-origin" };
    expect(
      adminGate(visit("/admin/products", "", again))?.headers.get("location"),
    ).toBe(`${SITE}/admin/login?returnTo=%2Fadmin%2Fproducts`);
  });
});

describe("admin routing under /admin", () => {
  it("the IP allowlist is exact, and empty means off (D-171)", () => {
    const from = (ip: string) => visit("/admin", "", { "x-forwarded-for": ip });
    expect(isAdminIpAllowed(from("1.2.3.4"), "")).toBe(true);
    expect(isAdminIpAllowed(from("1.2.3.4"), "1.2.3.4, 5.6.7.8")).toBe(true);
    expect(isAdminIpAllowed(from("1.2.3.40"), "1.2.3.4")).toBe(false);
  });

  it("the staff API goes straight to its handlers (they check origin and permission)", async () => {
    const res = await adminProxy(visit("/admin/api/auth/me"));
    expect(res.headers.get("x-middleware-next")).toBe("1");
  });

  it("console pages carry their path for returnTo", async () => {
    const res = await adminProxy(
      visit("/admin/products?page=2", "__Secure-adm_at=x"),
    );
    expect(res.headers.get("x-middleware-request-x-admin-path")).toBe(
      "/admin/products?page=2",
    );
  });
});
