import { expect } from "vitest";

import { testRouter } from "./mock-router";
import { DEMO_PASSWORD } from "@/mocks/data/users";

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

export const signIn = async () => {
  const res = await post("/auth/login", {
    email: "demo@example.com",
    password: DEMO_PASSWORD,
  });
  expect(res.status).toBe(200);
  return tokensOf(res.body);
};
