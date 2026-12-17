import { describe, expect, it } from "vitest";

import { errorCode, post, tokensOf } from "../../helpers/mock-auth";
import { TEST_MOCK_SETTINGS, testRouter } from "../../helpers/mock-router";

const CODE = TEST_MOCK_SETTINGS.otpCode ?? "";
const newPhone = () =>
  `+88018${String(Math.floor(Math.random() * 1e8)).padStart(8, "0")}`;
const newEmail = () => `acc-${crypto.randomUUID().slice(0, 8)}@example.com`;

// A new phone-only customer, signed in; calls with its access token.
async function newCustomer() {
  const target = { channel: "sms", phone: newPhone() };
  await post("/auth/otp/send", { ...target, purpose: "login" });
  const res = await post("/auth/otp/verify", { ...target, code: CODE });
  const { accessToken } = tokensOf(res.body);
  return (method: "POST" | "PATCH", path: `/${string}`, body: unknown) =>
    testRouter({
      method,
      path,
      body,
      headers: { authorization: `Bearer ${accessToken}` },
    });
}

describe("mock account: name and contacts (D-246, D-247)", () => {
  it("PATCH /account/profile saves a trimmed name; bad names → 422; no token → 401", async () => {
    const call = await newCustomer();
    const res = await call("PATCH", "/account/profile", {
      firstName: "  Rahim ",
      lastName: "Uddin-Khan",
    });
    expect(res.body).toMatchObject({
      data: { user: { name: "Rahim Uddin-Khan", profileComplete: true } },
    });
    const bad = await call("PATCH", "/account/profile", {
      firstName: "R4him",
      lastName: "x".repeat(51),
    });
    expect(bad.status).toBe(422);
    const anon = await testRouter({
      method: "PATCH",
      path: "/account/profile",
      body: { firstName: "A", lastName: "B" },
    });
    expect(errorCode(anon.body)).toBe("UNAUTHENTICATED");
  });

  it("adds an email with its code; a wrong code → OTP_INCORRECT", async () => {
    const call = await newCustomer();
    const target = { channel: "email", email: newEmail() };
    const sent = await call("POST", "/account/contact/send", target);
    expect(sent.body).toEqual({ data: { resendAfter: 60 } });
    const wrong = await call("POST", "/account/contact/verify", {
      ...target,
      code: CODE === "000000" ? "111111" : "000000",
    });
    expect(errorCode(wrong.body)).toBe("OTP_INCORRECT");
    const res = await call("POST", "/account/contact/verify", {
      ...target,
      code: CODE,
    });
    expect(res.body).toMatchObject({
      data: { user: { email: target.email, emailVerified: true } },
    });
  });

  it("a phone or email another account has → 409 CONTACT_IN_USE (never merged)", async () => {
    const call = await newCustomer();
    const taken = { channel: "email", email: "demo@example.com" };
    const res = await call("POST", "/account/contact/send", taken);
    expect(res.status).toBe(409);
    expect(errorCode(res.body)).toBe("CONTACT_IN_USE");
  });
});
