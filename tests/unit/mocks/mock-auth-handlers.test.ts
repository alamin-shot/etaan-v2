import { describe, expect, it, vi } from "vitest";

import { errorCode, me, post, signIn, tokensOf } from "../../helpers/mock-auth";
import { DEMO_PASSWORD } from "@/mocks/data/users";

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
