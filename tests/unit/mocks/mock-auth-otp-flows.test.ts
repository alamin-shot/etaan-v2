import { describe, expect, it } from "vitest";

import { errorOf, mailboxBrowser } from "../../helpers/mock-mailbox";
import { TEST_MOCK_SETTINGS } from "../../helpers/mock-router";

const CODE = TEST_MOCK_SETTINGS.otpCode ?? "";
const newPhone = () =>
  `+88017${String(Math.floor(Math.random() * 1e8)).padStart(8, "0")}`;
const newEmail = () => `m-${crypto.randomUUID().slice(0, 8)}@example.com`;
const login = { purpose: "login" };

describe("mock code sign-in, SMS and email (D-240)", () => {
  it("an unknown phone signs in with its code and becomes a new account (D-091)", async () => {
    const box = mailboxBrowser();
    const target = { channel: "sms", phone: newPhone() };
    const sent = await box.post("/auth/otp/send", { ...target, ...login });
    expect(sent.body).toEqual({ data: { resendAfter: 60 } });
    expect(await box.latest()).toMatchObject({
      type: "sign-in-code",
      to: target.phone,
      code: CODE,
    });
    const res = await box.post("/auth/otp/verify", { ...target, code: CODE });
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({
      data: {
        isNew: true,
        user: {
          phone: target.phone,
          phoneVerified: true,
          profileComplete: false,
        },
      },
    });
  });

  it("an unknown email becomes a new account with the email confirmed", async () => {
    const box = mailboxBrowser();
    const email = newEmail();
    const target = { channel: "email", email };
    await box.post("/auth/otp/send", { ...target, ...login });
    expect(await box.latest()).toMatchObject({ to: email, code: CODE });
    const res = await box.post("/auth/otp/verify", { ...target, code: CODE });
    expect(res.body).toMatchObject({
      data: { isNew: true, user: { email, emailVerified: true, phone: null } },
    });
  });

  it("a known email signs in to the same account, whatever the case", async () => {
    const box = mailboxBrowser();
    const target = { channel: "email", email: "Demo@Example.com" };
    await box.post("/auth/otp/send", { ...target, ...login });
    expect(await box.latest()).toMatchObject({ to: "demo@example.com" });
    const res = await box.post("/auth/otp/verify", { ...target, code: CODE });
    expect(res.body).toMatchObject({
      data: { isNew: false, user: { id: "u_demo_email" } },
    });
  });

  it("wrong codes: OTP_INCORRECT, then OTP_INVALIDATED on the fifth (D-090)", async () => {
    const box = mailboxBrowser();
    const target = { channel: "email", email: newEmail() };
    await box.post("/auth/otp/send", { ...target, ...login });
    const wrong = { ...target, code: "000000" };
    for (let i = 0; i < 4; i += 1) {
      expect(
        errorOf((await box.post("/auth/otp/verify", wrong)).body).code,
      ).toBe("OTP_INCORRECT");
    }
    expect(errorOf((await box.post("/auth/otp/verify", wrong)).body).code).toBe(
      "OTP_INVALIDATED",
    );
    const right = { ...target, code: CODE };
    expect(errorOf((await box.post("/auth/otp/verify", right)).body).code).toBe(
      "OTP_INVALIDATED",
    );
  });

  it("a phone code does not work for an email, and a bad email is refused", async () => {
    const box = mailboxBrowser();
    const phone = newPhone();
    await box.post("/auth/otp/send", { channel: "sms", phone, ...login });
    const other = { channel: "email", email: newEmail(), code: CODE };
    const res = await box.post("/auth/otp/verify", other);
    expect(errorOf(res.body).code).toBe("OTP_INVALIDATED");
    const bad = { channel: "email", email: "not-an-email", ...login };
    expect((await box.post("/auth/otp/send", bad)).status).toBe(422);
  });
});
