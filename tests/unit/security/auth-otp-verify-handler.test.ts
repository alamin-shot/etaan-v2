import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  authRequest,
  authState,
  resetAuthState,
  cookieLine,
  testTokens,
} from "../../helpers/auth-handler-mocks";
import { otpVerify } from "@/lib/api-handlers/auth/otp-verify";

vi.mock(
  "@/config/env",
  async () => (await import("../../helpers/auth-handler-mocks")).fakes.env,
);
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
const body = { channel: "email", email: "a@example.com", code: "123456" };
const send = (origin?: string, data: unknown = body) =>
  otpVerify(authRequest("otp/verify", { body: data, origin }));

beforeEach(() =>
  resetAuthState({
    ok: true,
    data: { user, isNew: false, tokens: testTokens },
  }),
);

describe("POST /auth/otp/verify (D-240)", () => {
  it("sets the cookies; the body has the user and no token", async () => {
    const res = await send();
    expect(res.status).toBe(200);
    const text = await res.text();
    expect(text).not.toContain("access-token");
    expect(JSON.parse(text)).toEqual({ data: { user, isNew: false } });
    const at = cookieLine(res, "at");
    expect(at).toMatch(/^at=access-token; Path=\/; Expires=.+; Max-Age=\d+;/);
    expect(at).toMatch(/Secure; HttpOnly; SameSite=lax$/i);
    const rt = cookieLine(res, "rt");
    expect(rt).toMatch(/^rt=refresh-token; Path=\/; Expires=.+; Max-Age=\d+;/);
    expect(rt).toMatch(/Secure; HttpOnly; SameSite=strict$/i);
    const sx = cookieLine(res, "sx");
    expect(sx).toMatch(
      /^sx=\d+; Path=\/; Expires=.+; Max-Age=\d+; Secure; SameSite=lax$/i,
    );
  });

  it("without remember-me, rt and sx are session cookies", async () => {
    authState.result = {
      ok: true,
      data: { user, isNew: true, tokens: { ...testTokens, remember: false } },
    };
    const res = await send();
    expect(cookieLine(res, "rt")).not.toMatch(/Max-Age|Expires/);
    expect(cookieLine(res, "sx")).not.toMatch(/Max-Age|Expires/);
    expect(cookieLine(res, "at")).toMatch(/Max-Age=\d+/);
  });

  it("guards: other origin, invalid body, rate limit; no backend call", async () => {
    expect((await send("https://evil.example")).status).toBe(403);
    expect((await send(undefined, { ...body, code: "12345" })).status).toBe(
      422,
    );
    const noChannel = { email: "a@example.com", code: "123456" };
    expect((await send(undefined, noChannel)).status).toBe(422);
    authState.limited = true;
    const limited = await send();
    expect(limited.status).toBe(429);
    expect(limited.headers.get("Retry-After")).toBe("60");
    expect(authState.calls).toHaveLength(0);
  });
});
