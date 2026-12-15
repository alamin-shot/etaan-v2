import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  authRequest,
  authState,
  resetAuthState,
  cookieLine,
  testTokens,
} from "../../helpers/auth-handler-mocks";
import { login } from "@/lib/api-handlers/auth/login";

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

const user = { id: "u_1" };
const body = { email: "a@example.com", password: "secret-pass" };
const send = (origin?: string, data: unknown = body) =>
  login(authRequest("login", { body: data, origin }));

beforeEach(() =>
  resetAuthState({ ok: true, data: { user, tokens: testTokens } }),
);

describe("POST /api/auth/login (M5 batch 2)", () => {
  it("sets the cookies; the body has the user and no token", async () => {
    const res = await send();
    expect(res.status).toBe(200);
    const text = await res.text();
    expect(text).not.toContain("access-token");
    expect(JSON.parse(text)).toEqual({ data: { user } });
    const at = cookieLine(res, "at");
    expect(at).toMatch(/^at=access-token; Path=\/; Expires=.+; Max-Age=\d+;/);
    expect(at).toMatch(/Secure; HttpOnly; SameSite=lax$/i);
    const rt = cookieLine(res, "rt");
    expect(rt).toMatch(
      /^rt=refresh-token; Path=\/api\/auth; Expires=.+; Max-Age=\d+;/,
    );
    expect(rt).toMatch(/Secure; HttpOnly; SameSite=strict$/i);
    const sx = cookieLine(res, "sx");
    expect(sx).toMatch(
      /^sx=\d+; Path=\/; Expires=.+; Max-Age=\d+; Secure; SameSite=lax$/i,
    );
  });

  it("without remember-me, rt and sx are session cookies", async () => {
    authState.result = {
      ok: true,
      data: { user, tokens: { ...testTokens, remember: false } },
    };
    const res = await send();
    expect(cookieLine(res, "rt")).not.toMatch(/Max-Age|Expires/);
    expect(cookieLine(res, "sx")).not.toMatch(/Max-Age|Expires/);
    expect(cookieLine(res, "at")).toMatch(/Max-Age=\d+/);
  });

  it("guards: other origin, bot, invalid body, rate limit; no backend call", async () => {
    expect((await send("https://evil.example")).status).toBe(403);
    authState.bot = true;
    expect((await send()).status).toBe(403);
    authState.bot = false;
    expect((await send(undefined, { password: "x" })).status).toBe(422);
    authState.limited = true;
    const limited = await send();
    expect(limited.status).toBe(429);
    expect(limited.headers.get("Retry-After")).toBe("60");
    expect(authState.calls).toHaveLength(0);
  });
});
