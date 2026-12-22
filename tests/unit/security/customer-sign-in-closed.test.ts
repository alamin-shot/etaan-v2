import { beforeEach, expect, it, vi } from "vitest";

import {
  authRequest,
  authState,
  fakes,
  resetAuthState,
} from "../../helpers/auth-handler-mocks";
import { otpSend } from "@/lib/api-handlers/auth/otp-send";
import { otpVerify } from "@/lib/api-handlers/auth/otp-verify";

const helpers = vi.hoisted(
  () => () => import("../../helpers/auth-handler-mocks"),
);
vi.mock("@/config/env", async () => (await helpers()).fakes.env);
vi.mock("@/config/env-public", async () => (await helpers()).fakes.publicEnv);
vi.mock(
  "@/lib/data-source/call-data-source",
  async () => (await helpers()).fakes.callDataSource,
);

const target = { channel: "sms", phone: "+8801712345678" };

beforeEach(() => resetAuthState({ ok: true, data: { resendAfter: 60 } }));

// Launch without customer sign-in (D-293): hiding the form is not enough, the calls are closed too.
it("no code is sent or checked while customer sign-in is closed", async () => {
  for (const value of ["", "false"]) {
    fakes.env.env.CUSTOMER_SIGN_IN = value;
    const send = { ...target, purpose: "login" };
    const verify = { ...target, code: "123456", remember: true };
    for (const answer of [
      await otpSend(authRequest("otp/send", { body: send })),
      await otpVerify(authRequest("otp/verify", { body: verify })),
    ])
      expect(answer.status).toBe(404);
  }
  expect(authState.calls).toEqual([]);
});
