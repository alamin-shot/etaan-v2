import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";

import { authGate } from "@/lib/proxy/auth-gate";

const visit = (path: string, cookie = "") =>
  new NextRequest(`http://localhost${path}`, {
    headers: cookie ? { cookie } : {},
  });
const locationOf = (path: string, cookie?: string) =>
  authGate(visit(path, cookie))?.headers.get("location") ?? null;

describe("proxy route protection (plan 14 §4, D-234)", () => {
  it("signed out on /account → login with the full returnTo", () => {
    expect(locationOf("/account?tab=1")).toBe(
      "http://localhost/login?returnTo=%2Faccount%3Ftab%3D1",
    );
    expect(locationOf("/account/orders")).toBe(
      "http://localhost/login?returnTo=%2Faccount%2Forders",
    );
  });

  it("access token gone but a session stamp → renew first via the refresh route", () => {
    expect(locationOf("/account", "sx=123")).toBe(
      "http://localhost/api/auth/refresh?returnTo=%2Faccount",
    );
  });

  it("signed in: /account passes, /login goes to /account; other pages are untouched", () => {
    expect(authGate(visit("/account", "at=x; sx=1"))).toBeNull();
    expect(locationOf("/login?returnTo=%2Fcart", "at=x")).toBe(
      "http://localhost/account",
    );
    expect(authGate(visit("/c/men"))).toBeNull();
    expect(authGate(visit("/accounts"))).toBeNull();
    expect(authGate(visit("/login"))).toBeNull();
  });
});
