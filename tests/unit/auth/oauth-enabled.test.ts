import { beforeEach, describe, expect, it, vi } from "vitest";

import { oauthEnabled } from "@/lib/auth/oauth-enabled";

const env = vi.hoisted(() => ({
  MOCK_BACKEND: "true",
  CUSTOMER_SIGN_IN: "true",
  OAUTH_GOOGLE_ENABLED: "",
  OAUTH_FACEBOOK_ENABLED: "",
}));
vi.mock("@/config/env", () => ({ env }));

beforeEach(() => {
  env.OAUTH_GOOGLE_ENABLED = "";
  env.OAUTH_FACEBOOK_ENABLED = "";
});

describe("oauthEnabled (D-245: postponed, off by default)", () => {
  it("is off when the switch is unset or false, mocks included", () => {
    expect(oauthEnabled("google")).toBe(false);
    expect(oauthEnabled("facebook")).toBe(false);
    env.OAUTH_GOOGLE_ENABLED = "false";
    expect(oauthEnabled("google")).toBe(false);
  });

  it("follows each provider's own switch", () => {
    env.OAUTH_FACEBOOK_ENABLED = "true";
    expect(oauthEnabled("facebook")).toBe(true);
    expect(oauthEnabled("google")).toBe(false);
  });

  it("stays off while customers can't sign in (D-293)", () => {
    env.OAUTH_FACEBOOK_ENABLED = "true";
    env.CUSTOMER_SIGN_IN = "";
    expect(oauthEnabled("facebook")).toBe(false);
    env.CUSTOMER_SIGN_IN = "true";
  });
});
