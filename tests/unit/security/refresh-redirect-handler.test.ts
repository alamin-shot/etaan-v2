import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  authState,
  backendFailure,
  cookieLine,
  resetAuthState,
  testTokens,
} from "../../helpers/auth-handler-mocks";
import { refreshRedirect } from "@/lib/api-handlers/auth/refresh-redirect";

vi.mock(
  "@/config/env-public",
  async () =>
    (await import("../../helpers/auth-handler-mocks")).fakes.publicEnv,
);
vi.mock(
  "@/lib/data-source/call-data-source",
  async () =>
    (await import("../../helpers/auth-handler-mocks")).fakes.callDataSource,
);

const renew = (returnTo: string, cookie = "rt=refresh-token; sx=1") =>
  refreshRedirect(
    new NextRequest(
      `http://localhost/api/auth/refresh?returnTo=${encodeURIComponent(returnTo)}`,
      { headers: { cookie } },
    ),
  );
const where = (res: Response) => res.headers.get("location");

beforeEach(() => resetAuthState({ ok: true, data: { tokens: testTokens } }));

describe("GET /api/auth/refresh?returnTo= (D-234)", () => {
  it("new tokens → 303 back to returnTo with the new cookies", async () => {
    const res = await renew("/account?tab=1");
    expect(res.status).toBe(303);
    expect(where(res)).toBe("http://localhost/account?tab=1");
    expect(cookieLine(res, "at")).toContain("at=access-token");
    expect(authState.calls).toHaveLength(1);
  });

  it("session over (401/403) → cookies cleared, login with reason=expired", async () => {
    for (const status of [401, 403]) {
      resetAuthState(backendFailure(status, "UNAUTHENTICATED"));
      const res = await renew("/account");
      expect(where(res)).toBe(
        "http://localhost/login?returnTo=%2Faccount&reason=expired",
      );
      expect(cookieLine(res, "at")).toMatch(/Max-Age=0/);
      expect(cookieLine(res, "rt")).toMatch(/Max-Age=0/);
    }
  });

  it("no rt cookie or a passing backend failure → login, nothing cleared", async () => {
    const noRt = await renew("/account", "sx=1");
    expect(where(noRt)).toBe("http://localhost/login?returnTo=%2Faccount");
    expect(noRt.headers.getSetCookie()).toEqual([]);
    expect(authState.calls).toHaveLength(0);
    resetAuthState(backendFailure(503, "UNAVAILABLE"));
    const down = await renew("/account");
    expect(where(down)).toBe("http://localhost/login?returnTo=%2Faccount");
    expect(down.headers.getSetCookie()).toEqual([]);
  });

  it("returnTo to another site is never followed (open redirect)", async () => {
    for (const bad of ["//evil.example", "https://evil.example/x", "/\\evil"]) {
      expect(where(await renew(bad))).toBe("http://localhost/");
    }
  });
});
