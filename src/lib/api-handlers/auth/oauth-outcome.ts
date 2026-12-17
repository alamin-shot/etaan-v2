import type { OauthError } from "@/types/auth/oauth";

// Backend error code → the /login notice (D-243). Anything unexpected is the general one.
export function oauthOutcome(code: string): OauthError {
  if (code === "OAUTH_EMAIL_UNVERIFIED") return "oauth-unverified";
  if (code === "OAUTH_NO_EMAIL") return "oauth-no-email";
  return "oauth";
}
