import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  authState,
  resetAuthState,
  testTokens,
} from "../../helpers/auth-handler-mocks";
import {
  locationOf,
  oauthGet,
  oauthState as state,
  oauthTx as tx,
  setCookieOf,
} from "../../helpers/oauth-handler-requests";
import { oauthCallback } from "@/lib/api-handlers/auth/oauth-callback";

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

const back = (query: string) =>
  oauthCallback(oauthGet(`google/callback?${query}`, tx), "google");

beforeEach(() =>
  resetAuthState({
    ok: true,
    data: { user: { id: "u_1" }, isNew: false, tokens: testTokens },
  }),
);

describe("GET /login/oauth/{p}/callback (D-243)", () => {
  it("state mismatch or no cookie → /login notice, no backend call", async () => {
    const res = await back("code=c&state=other");
    expect(locationOf(res)).toBe("/login?error=oauth&provider=google");
    const none = await oauthCallback(
      oauthGet(`google/callback?code=c&state=${state}`),
      "google",
    );
    expect(locationOf(none)).toBe("/login?error=oauth&provider=google");
    expect(authState.calls).toHaveLength(0);
  });

  it("cancel → /login with returnTo, no notice; the cookie is cleared", async () => {
    const res = await back(`error=access_denied&state=${state}`);
    expect(locationOf(res)).toBe("/login?returnTo=%2Fcart");
    expect(setCookieOf(res)).toMatch(/oauth_tx=;.*Max-Age=0/);
  });

  it("success → auth cookies + 303 to returnTo, with code + verifier sent", async () => {
    const ok = await back(`code=c&state=${state}`);
    expect([ok.status, locationOf(ok)]).toEqual([303, "/cart"]);
    expect(setCookieOf(ok)).toMatch(/at=access-token/);
    expect(authState.calls[0]).toMatchObject({
      body: { code: "c", codeVerifier: tx.verifier },
    });
  });

  it("a refusal becomes its notice", async () => {
    authState.result = {
      ok: false,
      error: {
        status: 422,
        code: "OAUTH_NO_EMAIL",
        message: "x",
        isNetwork: false,
        isCancelled: false,
      },
    };
    const refused = await back(`code=c&state=${state}`);
    expect(locationOf(refused)).toBe(
      "/login?returnTo=%2Fcart&error=oauth-no-email&provider=google",
    );
  });
});
