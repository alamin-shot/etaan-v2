import { expect } from "vitest";

import { testRouter } from "./mock-router";
import {
  DEFAULT_MOCK_TOTP,
  DEMO_STAFF_PASSWORD,
} from "@/mocks/admin/staff/data";

// Calls into the mock backend's staff routes (no HTTP), shared by the admin mock tests.
type Tokens = {
  accessToken: string;
  refreshToken: string;
  refreshExpiresAt: number;
};

let ipCounter = 0;
// A fresh client IP per call site, so the D-121 delay of one test never slows another.
export const freshIp = () => `10.0.0.${(ipCounter += 1)}`;

export const adminPost = (path: `/${string}`, body: unknown, ip = "10.9.9.9") =>
  testRouter({ method: "POST", path, body, headers: { "x-client-ip": ip } });

export const adminGet = (
  path: `/${string}`,
  token?: string,
  query?: Record<string, string>,
) =>
  testRouter({
    method: "GET",
    path,
    query,
    headers: token ? { authorization: `Bearer ${token}` } : {},
  });

export const codeOf = (body: unknown) =>
  (body as { error: { code: string } }).error.code;
export const dataOf = <T>(body: unknown) => (body as { data: T }).data;

export async function startChallenge(email: string) {
  const res = await adminPost(
    "/admin/auth/login",
    { email, password: DEMO_STAFF_PASSWORD },
    freshIp(),
  );
  expect(res.status).toBe(200);
  return dataOf<{ challengeId: string }>(res.body).challengeId;
}

// Password + the mock 2FA code → the staff session tokens.
export async function staffSignIn(email = "owner@staff.test") {
  const challengeId = await startChallenge(email);
  const res = await adminPost("/admin/auth/verify-2fa", {
    challengeId,
    code: DEFAULT_MOCK_TOTP,
  });
  expect(res.status).toBe(200);
  return dataOf<{
    tokens: Tokens;
    staff: { role: string; permissions: string[] };
  }>(res.body);
}
