import { describe, expect, it } from "vitest";

import { errorOf, mailboxBrowser } from "../../helpers/mock-mailbox";
import { testRouter } from "../../helpers/mock-router";
import { DEMO_PASSWORD } from "@/mocks/data/users";

const person = { firstName: "Rafi", lastName: "Ahmed", acceptTerms: true };
const unique = () => `u${crypto.randomUUID().slice(0, 8)}@example.com`;

describe("mock register, verify email, reset password (M5 batch 5)", () => {
  it("register by email: 204, a confirm link, no sign-in before confirming", async () => {
    const box = mailboxBrowser();
    const email = unique();
    const password = "quiet-river-42";
    const res = await box.post("/auth/register", {
      ...person,
      email,
      password,
    });
    expect(res.status).toBe(204);
    expect(await box.latest()).toMatchObject({
      type: "verify-email",
      to: email,
    });
    const early = await box.post("/auth/login", { email, password });
    expect(early.status).toBe(403);
    expect(errorOf(early.body).code).toBe("EMAIL_NOT_VERIFIED");
    // The 403 sent a fresh link; it confirms the email once.
    const token = await box.latestToken();
    expect((await box.post("/auth/email/verify", { token })).status).toBe(204);
    expect((await box.post("/auth/email/verify", { token })).status).toBe(400);
    expect((await box.post("/auth/login", { email, password })).status).toBe(
      200,
    );
  });

  it("an existing email gets the same 204 and a sign-up-attempt message", async () => {
    const box = mailboxBrowser();
    const res = await box.post("/auth/register", {
      ...person,
      email: "demo@example.com",
      password: "quiet-river-42",
    });
    expect(res.status).toBe(204);
    expect(await box.latest()).toMatchObject({
      type: "sign-up-attempt",
      link: null,
    });
  });

  it("refuses common passwords, unaccepted terms, and both email and phone", async () => {
    const box = mailboxBrowser();
    const base = { ...person, email: unique() };
    const common = await box.post("/auth/register", {
      ...base,
      password: "Password1",
    });
    expect(errorOf(common.body).fieldErrors?.password).toEqual([
      "PASSWORD_TOO_COMMON",
    ]);
    const terms = await box.post("/auth/register", {
      ...base,
      password: "quiet-river-42",
      acceptTerms: false,
    });
    expect(errorOf(terms.body).code).toBe("TERMS_NOT_ACCEPTED");
    const both = await box.post("/auth/register", {
      ...base,
      phone: "+8801711999999",
      password: "quiet-river-42",
    });
    expect(both.status).toBe(422);
  });

  it("forgot → reset: new password works, old sign-ins end, the link works once", async () => {
    const box = mailboxBrowser();
    const email = "demo@example.com";
    const login = await box.post("/auth/login", {
      email,
      password: DEMO_PASSWORD,
    });
    const { accessToken } = (
      login.body as { data: { tokens: { accessToken: string } } }
    ).data.tokens;
    expect((await box.post("/auth/password/forgot", { email })).status).toBe(
      204,
    );
    const token = await box.latestToken();
    const password = "brand-new-pass-77";
    expect(
      (await box.post("/auth/password/reset", { token, password })).status,
    ).toBe(204);
    expect(
      (await box.post("/auth/password/reset", { token, password })).status,
    ).toBe(400);
    const me = await testRouter({
      method: "GET",
      path: "/auth/me",
      headers: { authorization: `Bearer ${accessToken}` },
    });
    expect(me.status).toBe(401);
    expect((await box.post("/auth/login", { email, password })).status).toBe(
      200,
    );
    // Put the demo password back for the other tests.
    await box.post("/auth/password/forgot", { email });
    const again = await box.latestToken();
    await box.post("/auth/password/reset", {
      token: again,
      password: DEMO_PASSWORD,
    });
  });

  it("forgot and resend answer 204 for unknown emails and send nothing", async () => {
    const box = mailboxBrowser();
    const email = unique();
    expect((await box.post("/auth/password/forgot", { email })).status).toBe(
      204,
    );
    expect((await box.post("/auth/email/resend", { email })).status).toBe(204);
    expect(await box.messages()).toEqual([]);
  });

  it("each browser sees only its own mailbox; none without the demo id", async () => {
    const a = mailboxBrowser();
    const b = mailboxBrowser();
    await a.post("/auth/email/resend", { email: "unverified@example.com" });
    expect(await a.messages()).toHaveLength(1);
    expect(await b.messages()).toEqual([]);
    const none = await testRouter({ method: "GET", path: "/demo/mailbox" });
    expect(none.body).toEqual({ data: { messages: [] } });
  });
});
