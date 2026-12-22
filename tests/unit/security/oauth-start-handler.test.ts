import { beforeEach, describe, expect, it, vi } from "vitest";

import { authState, resetAuthState } from "../../helpers/auth-handler-mocks";
import { oauthGet, setCookieOf } from "../../helpers/oauth-handler-requests";
import { oauthStart } from "@/lib/api-handlers/auth/oauth-start";

vi.mock(
  "@/config/env-public",
  async () =>
    (await import("../../helpers/auth-handler-mocks")).fakes.publicEnv,
);
vi.mock("@/config/env", () => ({
  env: {
    MOCK_BACKEND: "false",
    OAUTH_GOOGLE_ENABLED: "true",
    CUSTOMER_SIGN_IN: "true",
  },
}));
vi.mock(
  "@/lib/rate-limit/rate-limiter",
  async () =>
    (await import("../../helpers/auth-handler-mocks")).fakes.rateLimiter,
);
vi.mock(
  "@/lib/data-source/call-data-source",
  async () =>
    (await import("../../helpers/auth-handler-mocks")).fakes.callDataSource,
);

beforeEach(() =>
  resetAuthState({ ok: true, data: { url: "https://accounts.example/auth" } }),
);

describe("GET /login/oauth/{p}/start (D-243)", () => {
  it("unknown or switched-off provider → 404; limited → 429", async () => {
    expect((await oauthStart(oauthGet("x/start"), "twitter")).status).toBe(404);
    expect((await oauthStart(oauthGet("x/start"), "facebook")).status).toBe(
      404,
    );
    authState.limited = true;
    expect((await oauthStart(oauthGet("x/start"), "google")).status).toBe(429);
  });

  it("302 to the backend's URL with an httpOnly oauth_tx cookie; the challenge, not the verifier", async () => {
    const res = await oauthStart(
      oauthGet("google/start?returnTo=%2Fcart"),
      "google",
    );
    expect(res.status).toBe(302);
    expect(res.headers.get("location")).toBe("https://accounts.example/auth");
    expect(setCookieOf(res)).toMatch(
      /oauth_tx=.+Path=\/login\/oauth;.*HttpOnly; SameSite=lax/i,
    );
    const call = authState.calls[0] as {
      path: string;
      body: Record<string, string>;
    };
    expect(call.path).toBe("/auth/oauth/google/start");
    expect(call.body).toMatchObject({
      redirectUri: "https://etaan.test/login/oauth/google/callback",
      codeChallengeMethod: "S256",
    });
    expect(setCookieOf(res)).not.toContain(call.body.codeChallenge);
  });

  it("backend down → /login with the general notice and no cookie", async () => {
    authState.result = {
      ok: false,
      error: {
        status: 503,
        code: "UNAVAILABLE",
        message: "x",
        isNetwork: false,
        isCancelled: false,
      },
    };
    const res = await oauthStart(oauthGet("google/start"), "google");
    expect(res.headers.get("location")).toMatch(
      /\/login\?error=oauth&provider=google$/,
    );
    expect(setCookieOf(res)).toBe("");
  });
});
