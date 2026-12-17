import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";

import { adminGate } from "@/lib/proxy/admin-gate";
import { isAdminIpAllowed } from "@/lib/proxy/admin-ip-allowed";
import { adminProxy } from "@/lib/proxy/admin-proxy";

const visit = (path: string, cookie = "", ip = "") =>
  new NextRequest(`http://admin.localhost${path}`, {
    headers: {
      ...(cookie && { cookie }),
      ...(ip && { "x-forwarded-for": ip }),
    },
  });
const locationOf = (path: string, cookie?: string) =>
  adminGate(visit(path, cookie))?.headers.get("location") ?? null;

describe("admin proxy gate (plan 16 §2, D-149 layer 1)", () => {
  it("signed out → /login with returnTo; with a stamp → renew first", () => {
    expect(locationOf("/?range=30d")).toBe(
      "http://admin.localhost/login?returnTo=%2F%3Frange%3D30d",
    );
    expect(locationOf("/", "__Host-adm_sx=1")).toBe(
      "http://admin.localhost/api/admin/auth/refresh?returnTo=%2F",
    );
  });

  it("signed in: console pages pass, sign-in pages go to the overview", () => {
    expect(adminGate(visit("/", "__Host-adm_at=x"))).toBeNull();
    expect(locationOf("/login", "__Host-adm_at=x")).toBe(
      "http://admin.localhost/",
    );
  });

  it("/login/2fa needs a pending sign-in", () => {
    expect(locationOf("/login/2fa")).toBe("http://admin.localhost/login");
    expect(adminGate(visit("/login/2fa", "__Host-adm_2fa=c"))).toBeNull();
  });

  it("the plain dev names do nothing when the flag is off (production names only)", () => {
    expect(locationOf("/", "adm_at=x")).toBe("http://admin.localhost/login");
  });
});

describe("admin host routing", () => {
  it("the IP allowlist is exact, and empty means off (D-171)", () => {
    expect(isAdminIpAllowed(visit("/", "", "1.2.3.4"), "")).toBe(true);
    expect(
      isAdminIpAllowed(visit("/", "", "1.2.3.4"), "1.2.3.4, 5.6.7.8"),
    ).toBe(true);
    expect(isAdminIpAllowed(visit("/", "", "1.2.3.40"), "1.2.3.4")).toBe(false);
  });

  it("staff BFF passes; other /api paths are 404 on the admin host", async () => {
    expect(
      (await adminProxy(visit("/api/admin/auth/me"))).headers.get(
        "x-middleware-next",
      ),
    ).toBe("1");
    expect((await adminProxy(visit("/api/catalog/products"))).status).toBe(404);
  });

  it("app paths with /admin redirect to the staff URL; robots is served", async () => {
    const res = await adminProxy(visit("/admin/403", "__Host-adm_at=x"));
    expect(res.headers.get("location")).toBe("http://admin.localhost/403");
    const robots = await adminProxy(visit("/robots.txt"));
    expect(robots.headers.get("x-middleware-rewrite")).toBe(
      "http://admin.localhost/admin/robots.txt",
    );
  });
});
