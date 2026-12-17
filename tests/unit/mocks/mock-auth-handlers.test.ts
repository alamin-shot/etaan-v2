import { describe, expect, it, vi } from "vitest";

import { errorCode, me, post, signIn, tokensOf } from "../../helpers/mock-auth";

describe("mock auth handlers (M5 batch 2)", () => {
  it("a code sign-in returns the public user and tokens, no internal fields", async () => {
    const tokens = await signIn();
    expect(tokens.accessToken).toEqual(expect.any(String));
    const res = await me(tokens.accessToken);
    const user = (res.body as { data: { user: Record<string, unknown> } }).data
      .user;
    expect(user).toMatchObject({ id: "u_demo_email", roles: ["customer"] });
    expect(user).not.toHaveProperty("createdAt");
  });

  it("there is no password login any more (D-240)", async () => {
    const res = await post("/auth/login", {
      email: "demo@example.com",
      password: "anything-1",
    });
    expect(res.status).toBe(404);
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

  it("refresh rotates once; reuse after the 10 s grace ends the sign-in", async () => {
    const first = await signIn();
    const res = await post("/auth/refresh", {
      refreshToken: first.refreshToken,
    });
    expect(res.status).toBe(200);
    const second = tokensOf(res.body);
    expect(second.refreshToken).not.toBe(first.refreshToken);
    const again = await post("/auth/refresh", {
      refreshToken: first.refreshToken,
    });
    expect(tokensOf(again.body)).toEqual(second);
    vi.useFakeTimers({ now: Date.now() + 10_001, toFake: ["Date"] });
    const reused = await post("/auth/refresh", {
      refreshToken: first.refreshToken,
    });
    vi.useRealTimers();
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
