import { describe, expect, it } from "vitest";

import { errorOf, mailboxBrowser } from "../../helpers/mock-mailbox";
import { TEST_MOCK_SETTINGS } from "../../helpers/mock-router";

const CODE = TEST_MOCK_SETTINGS.otpCode ?? "";
const newPhone = () =>
  `+88017${String(Math.floor(Math.random() * 1e8)).padStart(8, "0")}`;

describe("mock phone sign-in and sign-up (M5 batch 5)", () => {
  it("an unknown phone signs in with its code and becomes a new account (D-091)", async () => {
    const box = mailboxBrowser();
    const phone = newPhone();
    const sent = await box.post("/auth/otp/send", { phone, purpose: "login" });
    expect(sent.body).toEqual({ data: { resendAfter: 60 } });
    expect(await box.latest()).toMatchObject({
      type: "sign-in-code",
      to: phone,
      code: CODE,
    });
    const res = await box.post("/auth/otp/verify", {
      phone,
      code: CODE,
      purpose: "login",
    });
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({
      data: { user: { phone, phoneVerified: true, profileComplete: false } },
    });
  });

  it("wrong codes: OTP_INCORRECT, then OTP_INVALIDATED on the fifth (D-090)", async () => {
    const box = mailboxBrowser();
    const phone = newPhone();
    await box.post("/auth/otp/send", { phone, purpose: "login" });
    const wrong = { phone, code: "000000", purpose: "login" };
    for (let i = 0; i < 4; i += 1) {
      expect(
        errorOf((await box.post("/auth/otp/verify", wrong)).body).code,
      ).toBe("OTP_INCORRECT");
    }
    expect(errorOf((await box.post("/auth/otp/verify", wrong)).body).code).toBe(
      "OTP_INVALIDATED",
    );
    const right = { phone, code: CODE, purpose: "login" };
    expect(errorOf((await box.post("/auth/otp/verify", right)).body).code).toBe(
      "OTP_INVALIDATED",
    );
  });

  it("register by phone: code first, then the account exists; no sign-in (D-237)", async () => {
    const box = mailboxBrowser();
    const phone = newPhone();
    const password = "quiet-river-42";
    const body = {
      firstName: "Mita",
      lastName: "Das",
      phone,
      password,
      acceptTerms: true,
    };
    expect((await box.post("/auth/register", body)).status).toBe(204);
    expect(await box.latest()).toMatchObject({
      type: "sign-in-code",
      code: CODE,
    });
    expect((await box.post("/auth/login", { phone, password })).status).toBe(
      401,
    );
    const verify = { phone, code: CODE, purpose: "register" };
    const done = await box.post("/auth/otp/verify", verify);
    expect(done.status).toBe(204);
    expect((await box.post("/auth/login", { phone, password })).status).toBe(
      200,
    );
    // Same phone again: same answers, and a sign-up-attempt text instead of a second account.
    expect((await box.post("/auth/register", body)).status).toBe(204);
    expect((await box.post("/auth/otp/verify", verify)).status).toBe(204);
    expect(await box.latest()).toMatchObject({
      type: "sign-up-attempt",
      to: phone,
    });
  });

  it("a sign-up code is only resent while that sign-up waits", async () => {
    const box = mailboxBrowser();
    const res = await box.post("/auth/otp/send", {
      phone: newPhone(),
      purpose: "register",
    });
    expect(res.body).toEqual({ data: { resendAfter: 60 } });
    expect(await box.messages()).toEqual([]);
  });
});
