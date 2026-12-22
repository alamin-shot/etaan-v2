import { expect } from "vitest";

import { TEST_MOCK_SETTINGS, testRouter } from "./mock-router";

// Calls into the mock backend's auth routes (no HTTP), shared by the auth mock tests.
type Tokens = { accessToken: string; refreshToken: string };

export const post = (path: `/${string}`, body: unknown) =>
  testRouter({ method: "POST", path, body });
export const me = (token?: string) =>
  testRouter({
    method: "GET",
    path: "/auth/me",
    headers: token ? { authorization: `Bearer ${token}` } : {},
  });
export const errorCode = (body: unknown) =>
  (body as { error: { code: string } }).error.code;
export const tokensOf = (body: unknown) =>
  (body as { data: { tokens: Tokens } }).data.tokens;

// Signs the demo email account in with a sign-in code (D-240).
export const signIn = async () => {
  const target = { channel: "email", email: "demo@example.com" };
  await post("/auth/otp/send", { ...target, purpose: "login" });
  const code = TEST_MOCK_SETTINGS.otpCode;
  const res = await post("/auth/otp/verify", { ...target, code });
  expect(res.status).toBe(200);
  return tokensOf(res.body);
};

// Signs a phone in (a new phone makes a new customer) and returns the access token.
export const signUpByPhone = async (phone: string) => {
  const target = { channel: "sms", phone };
  await post("/auth/otp/send", { ...target, purpose: "login" });
  const code = TEST_MOCK_SETTINGS.otpCode;
  const res = await post("/auth/otp/verify", { ...target, code });
  expect(res.status).toBe(200);
  return tokensOf(res.body).accessToken;
};
