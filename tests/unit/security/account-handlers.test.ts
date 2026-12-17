import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { authState, resetAuthState } from "../../helpers/auth-handler-mocks";
import { contactSend } from "@/lib/api-handlers/account/contact-send";
import { contactVerify } from "@/lib/api-handlers/account/contact-verify";
import { profileUpdate } from "@/lib/api-handlers/account/profile-update";

vi.mock(
  "@/config/env-public",
  async () =>
    (await import("../../helpers/auth-handler-mocks")).fakes.publicEnv,
);
vi.mock("@/config/env", () => ({
  env: { OTP_DAILY_BUDGET: 500, OTP_GLOBAL_PER_HOUR: 60 },
}));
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

const call = (
  path: string,
  body: unknown,
  cookie = "at=tok",
  origin = "http://localhost",
) =>
  new NextRequest(`http://localhost/api/account/${path}`, {
    method: "POST",
    body: JSON.stringify(body),
    headers: {
      host: "localhost",
      origin,
      cookie,
      "content-type": "application/json",
    },
  });
const codeOf = async (res: Response) =>
  ((await res.json()) as { error: { code: string } }).error.code;
const phone = { channel: "sms", phone: "+8801712345678" };
const name = { firstName: "Rahim", lastName: "Uddin" };

beforeEach(() => resetAuthState({ ok: true, data: { resendAfter: 60 } }));

describe("/api/account/* (D-246, D-247)", () => {
  it("not signed in → 401; a session stamp only → TOKEN_EXPIRED (the client refreshes)", async () => {
    expect(await codeOf(await profileUpdate(call("profile", name, "")))).toBe(
      "UNAUTHENTICATED",
    );
    expect(
      await codeOf(await contactSend(call("contact/send", phone, "sx=1"))),
    ).toBe("TOKEN_EXPIRED");
    expect(authState.calls).toHaveLength(0);
  });

  it("another origin → 403; the name rule is checked on the server", async () => {
    const cross = await profileUpdate(
      call("profile", name, "at=tok", "https://evil.example"),
    );
    expect(cross.status).toBe(403);
    const bad = await profileUpdate(
      call("profile", { firstName: "1", lastName: "" }),
    );
    expect(bad.status).toBe(422);
    expect(authState.calls).toHaveLength(0);
  });

  it("the access token goes to the backend as a bearer token", async () => {
    await contactSend(call("contact/send", phone));
    expect(authState.calls[0]).toMatchObject({
      path: "/account/contact/send",
      headers: { authorization: "Bearer tok" },
    });
  });

  it("same limits as sign-in: 429; a used-up SMS cap → 503 OTP_UNAVAILABLE", async () => {
    authState.limited = true;
    expect((await contactSend(call("contact/send", phone))).status).toBe(429);
    expect(
      (
        await contactVerify(
          call("contact/verify", { ...phone, code: "123456" }),
        )
      ).status,
    ).toBe(429);
    authState.limited = false;
    authState.limitedRules = ["otp-sms-hour"];
    const capped = await contactSend(call("contact/send", phone));
    expect(capped.status).toBe(503);
    expect(await codeOf(capped)).toBe("OTP_UNAVAILABLE");
    expect(authState.calls).toHaveLength(0);
  });
});
