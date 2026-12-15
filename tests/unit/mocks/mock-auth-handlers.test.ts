import { describe, expect, it } from "vitest";

import { testRouter } from "../../helpers/mock-router";
import { DEMO_PASSWORD } from "@/mocks/data/users";

const post = (path: `/${string}`, body: unknown) =>
  testRouter({ method: "POST", path, body });
const me = (token?: string) =>
  testRouter({
    method: "GET",
    path: "/auth/me",
    headers: token ? { authorization: `Bearer ${token}` } : {},
  });
const errorCode = (body: unknown) =>
  (body as { error: { code: string } }).error.code;
type Tokens = { accessToken: string; refreshToken: string };
const tokensOf = (body: unknown) =>
  (body as { data: { tokens: Tokens } }).data.tokens;

const signIn = async () => {
  const res = await post("/auth/login", {
    email: "demo@example.com",
    password: DEMO_PASSWORD,
  });
  expect(res.status).toBe(200);
  return tokensOf(res.body);
};

describe("mock auth handlers (M5 batch 2)", () => {
  it("login returns the public user and tokens", async () => {
    const res = await post("/auth/login", {
      email: "demo@example.com",
      password: DEMO_PASSWORD,
    });
    const data = (res.body as { data: { user: Record<string, unknown> } }).data;
    expect(data.user).toMatchObject({
      id: "u_demo_email",
      roles: ["customer"],
    });
    expect(data.user).not.toHaveProperty("passwordHash");
  });

  it("wrong password, unknown email and password-less phone all answer the same 401", async () => {
    const answers = await Promise.all([
      post("/auth/login", { email: "demo@example.com", password: "nope-nope" }),
      post("/auth/login", { email: "who@example.com", password: "nope-nope" }),
      post("/auth/login", { phone: "+8801711000001", password: "nope-nope" }),
    ]);
    for (const res of answers) {
      expect(res.status).toBe(401);
      expect(errorCode(res.body)).toBe("UNAUTHENTICATED");
    }
  });

  it("me answers for a valid access token, 401 without one", async () => {
    const tokens = await signIn();
    const res = await me(tokens.accessToken);
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({
      data: {
        user: { id: "u_demo_email" },
        session: { expiresAt: expect.any(String) },
      },
    });
    expect(errorCode((await me()).body)).toBe("UNAUTHENTICATED");
    expect(errorCode((await me("forged")).body)).toBe("TOKEN_EXPIRED");
  });

  it("refresh rotates once; reusing the old token ends the sign-in", async () => {
    const first = await signIn();
    const res = await post("/auth/refresh", {
      refreshToken: first.refreshToken,
    });
    expect(res.status).toBe(200);
    const second = tokensOf(res.body);
    expect(second.refreshToken).not.toBe(first.refreshToken);
    const reused = await post("/auth/refresh", {
      refreshToken: first.refreshToken,
    });
    expect(reused.status).toBe(401);
    expect((await me(second.accessToken)).status).toBe(401);
  });

  it("logout ends the sign-in: access and refresh tokens stop working", async () => {
    const tokens = await signIn();
    const res = await post("/auth/logout", {
      refreshToken: tokens.refreshToken,
      reason: "user",
    });
    expect(res.status).toBe(204);
    expect((await me(tokens.accessToken)).status).toBe(401);
    const again = await post("/auth/refresh", {
      refreshToken: tokens.refreshToken,
    });
    expect(again.status).toBe(401);
  });
});
