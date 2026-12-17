import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  authRequest,
  authState,
  backendFailure,
  cookieLine,
  resetAuthState,
  testTokens,
} from "../../helpers/auth-handler-mocks";
import { DEMO_MAILBOX_HEADER } from "@/constants/demo/demo-mailbox";
import {
  forgotPassword,
  register,
  resetPassword,
} from "@/lib/api-handlers/auth/email-actions";
import { otpSend } from "@/lib/api-handlers/auth/otp-send";
import { otpVerify } from "@/lib/api-handlers/auth/otp-verify";

vi.mock(
  "@/config/env-public",
  async () =>
    (await import("../../helpers/auth-handler-mocks")).fakes.publicEnv,
);
vi.mock("@/config/env", () => ({ env: {} }));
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

const person = { firstName: "A", lastName: "B", acceptTerms: true };
const signUp = {
  ...person,
  email: "a@example.com",
  password: "quiet-river-42",
};
const phone = "+8801712345678";
const mailbox = "0b6f4a52-3c1e-4b8a-9d2f-7e5c1a0b9d33";

beforeEach(() => resetAuthState({ ok: true, data: undefined }));

describe("auth action handlers (M5 batch 5)", () => {
  it("register: 204 after the backend; the demo mailbox id is passed on", async () => {
    const res = await register(
      authRequest("register", { body: signUp, cookie: `demo_mbx=${mailbox}` }),
    );
    expect(res.status).toBe(204);
    expect(authState.calls[0]).toMatchObject({
      path: "/auth/register",
      headers: { [DEMO_MAILBOX_HEADER]: mailbox },
    });
  });

  it("register: a common password is refused before the backend (D-094)", async () => {
    const res = await register(
      authRequest("register", { body: { ...signUp, password: "Password1" } }),
    );
    expect(res.status).toBe(422);
    expect(await res.json()).toMatchObject({
      error: { fieldErrors: { password: ["PASSWORD_TOO_COMMON"] } },
    });
    expect(authState.calls).toHaveLength(0);
  });

  it("cross-origin → 403, bot → 403, limited → 429 with Retry-After", async () => {
    const other = await forgotPassword(
      authRequest("password/forgot", {
        body: { email: "a@example.com" },
        origin: "https://evil.test",
      }),
    );
    expect(other.status).toBe(403);
    authState.bot = true;
    expect(
      (await register(authRequest("register", { body: signUp }))).status,
    ).toBe(403);
    authState.bot = false;
    authState.limited = true;
    const limited = await otpSend(
      authRequest("otp/send", { body: { phone, purpose: "login" } }),
    );
    expect(limited.status).toBe(429);
    expect(limited.headers.get("Retry-After")).toBe("60");
    expect(authState.calls).toHaveLength(0);
  });

  it("reset: the backend's TOKEN_INVALID passes through", async () => {
    resetAuthState(backendFailure(400, "TOKEN_INVALID"));
    const res = await resetPassword(
      authRequest("password/reset", {
        body: { token: "t".repeat(43), password: "quiet-river-42" },
      }),
    );
    expect(res.status).toBe(400);
  });

  it("otp send: only BD numbers and the browser purposes", async () => {
    for (const body of [
      { phone: "+14155550100", purpose: "login" },
      { phone, purpose: "cod" },
    ]) {
      expect((await otpSend(authRequest("otp/send", { body }))).status).toBe(
        422,
      );
    }
  });

  it("otp verify: login sets cookies, register answers 204 without them", async () => {
    resetAuthState({
      ok: true,
      data: { user: { id: "u_1" }, tokens: testTokens },
    });
    const login = await otpVerify(
      authRequest("otp/verify", {
        body: { phone, code: "123456", purpose: "login" },
      }),
    );
    expect(await login.json()).toEqual({ data: { user: { id: "u_1" } } });
    expect(cookieLine(login, "at")).toMatch(/^at=access-token/);
    resetAuthState({ ok: true, data: undefined });
    const done = await otpVerify(
      authRequest("otp/verify", {
        body: { phone, code: "123456", purpose: "register" },
      }),
    );
    expect(done.status).toBe(204);
    expect(cookieLine(done, "at")).toBe("");
  });
});
