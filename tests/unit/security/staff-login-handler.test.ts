import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  authRequest,
  backendFailure,
  cookieLine,
  testTokens,
} from "../../helpers/auth-handler-mocks";
import { ADMIN_COOKIE } from "@/config/admin/cookies";
import { staffLogin } from "@/lib/api-handlers/admin/staff-login";
import { fetchEnvelope } from "@/lib/data-source/fetch-envelope";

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
// Only the network is faked: the answers still pass our real contract schemas.
vi.mock("@/lib/data-source/fetch-envelope", () => ({ fetchEnvelope: vi.fn() }));

const backend = vi.mocked(fetchEnvelope);
const challenge = { challengeId: "challenge-0123456789", expiresAt: 1e13 };
const staff = {
  id: "s_1",
  email: "owner@staff.test",
  name: "Owner",
  role: "owner",
  permissions: ["orders.view"],
  theme: null,
};
const answers = (...list: unknown[]) =>
  list.forEach((data) =>
    backend.mockResolvedValueOnce({ ok: true, data, meta: undefined }),
  );
const send = () =>
  staffLogin(
    authRequest("login", { body: { email: staff.email, password: "secret" } }),
  );

beforeEach(() => backend.mockReset());

describe("staff sign-in with and without the 6-digit code (D-308)", () => {
  it.each([{}, { codeRequired: true }])(
    "a code is needed (%o): only the challenge cookie, nobody is signed in",
    async (extra) => {
      answers({ ...challenge, ...extra });
      const res = await send();
      expect(await res.json()).toEqual({ data: { next: "2fa" } });
      expect(cookieLine(res, ADMIN_COOKIE.challenge)).toContain("challenge-0");
      expect(cookieLine(res, ADMIN_COOKIE.access)).toBe("");
      expect(backend).toHaveBeenCalledTimes(1);
    },
  );

  it("a first sign-in passes on what the authenticator app needs (D-329)", async () => {
    const enroll = { key: "ABC", uri: "otpauth://totp/Shop:me" };
    answers({ ...challenge, enroll });
    expect((await (await send()).json()).data.enroll).toEqual(enroll);
  });

  it("no code needed: our server finishes the sign-in, tokens only in cookies", async () => {
    answers(
      { ...challenge, codeRequired: false },
      { staff, tokens: testTokens },
    );
    const res = await send();
    const text = await res.text();
    expect(JSON.parse(text)).toEqual({ data: { next: "2fa" } });
    expect(text).not.toContain("access-token");
    expect(cookieLine(res, ADMIN_COOKIE.access)).toContain("access-token");
    expect(cookieLine(res, ADMIN_COOKIE.challenge)).toContain("Max-Age=0");
    expect(backend.mock.calls[1]?.[0]).toMatchObject({
      path: "/admin/auth/verify-2fa",
      body: { challengeId: challenge.challengeId },
    });
  });

  it("the second call fails: an error and no cookies", async () => {
    answers({ ...challenge, codeRequired: false });
    const { error } = backendFailure(503, "UNAVAILABLE");
    backend.mockResolvedValueOnce({ ok: false, error });
    const res = await send();
    expect(res.status).toBe(503);
    expect(res.headers.getSetCookie()).toEqual([]);
  });
});
