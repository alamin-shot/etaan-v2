import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  authRequest,
  authState,
  backendFailure,
  resetAuthState,
  setCookies,
  testTokens,
} from "../../helpers/auth-handler-mocks";
import { logout } from "@/lib/api-handlers/auth/logout";
import { me } from "@/lib/api-handlers/auth/me";
import { refresh } from "@/lib/api-handlers/auth/refresh";

vi.mock("server-only", () => ({}));
vi.mock(
  "@/config/env-public",
  async () =>
    (await import("../../helpers/auth-handler-mocks")).fakes.publicEnv,
);
vi.mock(
  "@/lib/security/bot-check",
  async () => (await import("../../helpers/auth-handler-mocks")).fakes.botCheck,
);
vi.mock(
  "@/lib/rate-limit/rate-limiter",
  async () =>
    (await import("../../helpers/auth-handler-mocks")).fakes.rateLimiter,
);
vi.mock(
  "@/lib/data-source/call-data-source",
  async () =>
    (await import("../../helpers/auth-handler-mocks")).fakes.callDataSource,
);

const post = (path: string, cookie?: string, body: unknown = {}) =>
  authRequest(path, { body, cookie });

beforeEach(() => resetAuthState({ ok: true, data: { tokens: testTokens } }));

describe("refresh, logout, me (M5 batch 2)", () => {
  it("refresh: no rt → 401 and cleared; ok → 204 with new cookies", async () => {
    const none = await refresh(post("refresh"));
    expect(none.status).toBe(401);
    expect(setCookies(none)).toMatch(/rt=; Path=\/api\/auth; Max-Age=0/);
    const ok = await refresh(post("refresh", "rt=old"));
    expect(ok.status).toBe(204);
    expect(setCookies(ok)).toContain("at=access-token");
    expect(authState.calls[0]).toMatchObject({ body: { refreshToken: "old" } });
  });

  it("refresh: backend 401 clears the cookies, 503 keeps them", async () => {
    authState.result = backendFailure(401, "UNAUTHENTICATED");
    expect(setCookies(await refresh(post("refresh", "rt=old")))).toContain(
      "Max-Age=0",
    );
    authState.result = backendFailure(503, "UNAVAILABLE");
    const down = await refresh(post("refresh", "rt=old"));
    expect(down.status).toBe(503);
    expect(setCookies(down)).toBe("");
  });

  it("refresh and logout refuse another origin", async () => {
    const evil = { body: {}, cookie: "rt=old", origin: "https://evil.example" };
    expect((await refresh(authRequest("refresh", evil))).status).toBe(403);
    expect((await logout(authRequest("logout", evil))).status).toBe(403);
  });

  it("logout clears the cookies even when the backend fails", async () => {
    authState.result = backendFailure(503, "UNAVAILABLE");
    const res = await logout(post("logout", "rt=old", { reason: "user" }));
    expect(res.status).toBe(204);
    expect(setCookies(res)).toMatch(/at=; Path=\/; Max-Age=0/);
  });

  it("me: signed out → nulls, rt only → TOKEN_EXPIRED, no backend call", async () => {
    expect(await (await me(authRequest("me"))).json()).toEqual({
      data: { user: null, session: null },
    });
    const expired = await me(authRequest("me", { cookie: "rt=old" }));
    expect(expired.status).toBe(401);
    expect((await expired.json()).error.code).toBe("TOKEN_EXPIRED");
    expect(authState.calls).toHaveLength(0);
  });

  it("me: the access token goes to the backend as a bearer token", async () => {
    authState.result = {
      ok: true,
      data: { user: { id: "u_1" }, session: null },
    };
    expect((await me(authRequest("me", { cookie: "at=tok" }))).status).toBe(
      200,
    );
    expect(authState.calls[0]).toMatchObject({
      headers: { authorization: "Bearer tok" },
    });
  });
});
