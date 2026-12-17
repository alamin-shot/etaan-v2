// Google and Facebook sign-in (D-032, D-227 Q6, D-243). The backend builds the provider URL and
// holds every client id and secret; we only keep the short-lived `oauth_tx` cookie.
export const OAUTH_PROVIDERS = ["google", "facebook"] as const;

export const OAUTH_PROVIDER_NAMES = {
  google: "Google",
  facebook: "Facebook",
} as const;

// state + PKCE verifier + returnTo, sent only to /api/auth/oauth, gone after 10 minutes.
export const OAUTH_TX_COOKIE = "oauth_tx";
export const OAUTH_TX_TTL_S = 10 * 60;
export const OAUTH_COOKIE_PATH = "/api/auth/oauth";

// `/login?error=` values after a failed provider sign-in (D-243); anything else is ignored.
export const OAUTH_ERRORS = [
  "oauth",
  "oauth-unverified",
  "oauth-no-email",
] as const;

// What the mock provider page offers (D-243); mock only.
export const DEMO_OAUTH_CHOICES = [
  "verified",
  "unverified",
  "no-email",
] as const;
