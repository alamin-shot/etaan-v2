import { afterEach, describe, expect, it, vi } from "vitest";

import {
  adminGet,
  adminPost,
  codeOf,
  dataOf,
  freshIp,
  staffSignIn,
  startChallenge,
} from "../../helpers/mock-admin";
import { signIn } from "../../helpers/mock-auth";
import { DEFAULT_MOCK_TOTP } from "@/mocks/admin/staff/data";
import { delayFor } from "@/mocks/admin/auth/login-delay";

afterEach(() => vi.useRealTimers());

describe("mock staff sign-in (plan 16 §3)", () => {
  it("a wrong password and an unknown email get the same 401 (D-251)", async () => {
    const ip = freshIp();
    const wrong = await adminPost(
      "/admin/auth/login",
      { email: "owner@staff.test", password: "nope" },
      ip,
    );
    const unknown = await adminPost(
      "/admin/auth/login",
      { email: "nobody@staff.test", password: "nope" },
      ip,
    );
    expect([wrong.status, unknown.status]).toEqual([401, 401]);
    expect(codeOf(wrong.body)).toBe("INVALID_CREDENTIALS");
    expect(wrong.body).toEqual(unknown.body);
  });

  it("the D-121 delay grows 0, 0, 1, 2, 4, 8 s and stops at 8 s", () => {
    expect([0, 1, 2, 3, 4, 5, 9].map(delayFor)).toEqual([
      0, 0, 1000, 2000, 4000, 8000, 8000,
    ]);
  });

  it("password + code → staff profile (no secrets) and tokens", async () => {
    const { staff, tokens } = await staffSignIn("viewer@staff.test");
    expect(staff).toMatchObject({ role: "viewer", theme: null });
    expect(staff).not.toHaveProperty("hash");
    expect(staff).not.toHaveProperty("salt");
    const me = await adminGet("/admin/auth/me", tokens.accessToken);
    expect(dataOf<{ staff: { email: string } }>(me.body).staff.email).toBe(
      "viewer@staff.test",
    );
  });

  it("4 wrong codes say CODE_WRONG, the 5th ends the challenge, then it is gone", async () => {
    const challengeId = await startChallenge("support@staff.test");
    const tryCode = (code: string) =>
      adminPost("/admin/auth/verify-2fa", { challengeId, code });
    for (let i = 0; i < 4; i += 1)
      expect(codeOf((await tryCode("000000")).body)).toBe("CODE_WRONG");
    expect(codeOf((await tryCode("000000")).body)).toBe("CODE_TOO_MANY");
    expect(codeOf((await tryCode(DEFAULT_MOCK_TOTP)).body)).toBe(
      "CHALLENGE_EXPIRED",
    );
  });

  it("a customer token is not a staff sign-in", async () => {
    const customer = await signIn();
    const res = await adminGet("/admin/auth/me", customer.accessToken);
    expect(codeOf(res.body)).toBe("UNAUTHENTICATED");
    const refresh = await adminPost("/admin/auth/refresh", {
      refreshToken: customer.refreshToken,
    });
    expect(refresh.status).toBe(401);
  });
});
