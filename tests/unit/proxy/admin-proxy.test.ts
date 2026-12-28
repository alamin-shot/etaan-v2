import { NextRequest } from "next/server";
import { describe, expect, it, vi } from "vitest";

import { adminProxy } from "@/lib/proxy/admin-proxy";

vi.mock("@/lib/api-handlers/admin/staff-refresh-redirect", () => ({
  staffRefreshRedirect: async () => new Response("renewed"),
}));
vi.mock("@/lib/api-handlers/admin/staff-refresh", () => ({
  staffRefresh: async () => new Response(null, { status: 204 }),
}));

const SITE = "http://localhost";
const visit = (path: string, cookie = "") =>
  new NextRequest(`${SITE}${path}`, { headers: cookie ? { cookie } : {} });

describe("admin proxy: calls, renewal and pages (D-269, D-297)", () => {
  it("staff calls go straight to their handlers (they check origin and permission)", async () => {
    const init = { method: "POST", headers: { "next-action": "x" } };
    const call = new NextRequest(`${SITE}/admin/orders`, init);
    const res = await adminProxy(call);
    expect(res.headers.get("x-middleware-next")).toBe("1");
    vi.stubEnv("ADMIN_IP_ALLOWLIST", "9.9.9.9");
    expect((await adminProxy(call)).status).toBe(404);
    vi.unstubAllEnvs();
  });

  it("session renewal is answered before the sign-in gate, inside the IP allowlist", async () => {
    const res = await adminProxy(visit("/admin/session/renew"));
    expect(await res.text()).toBe("renewed");
    const url = `${SITE}/admin/session/renew`;
    const post = new NextRequest(url, { method: "POST" });
    expect((await adminProxy(post)).status).toBe(204);
    vi.stubEnv("ADMIN_IP_ALLOWLIST", "9.9.9.9");
    expect((await adminProxy(visit("/admin/session/renew"))).status).toBe(404);
    vi.unstubAllEnvs();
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
