import "server-only";

import { env } from "@/config/env";
import { customerSignInOpen } from "@/lib/auth/customer-sign-in-open";
import type { OauthProvider } from "@/types/auth/oauth";

// Is this provider's button shown and its routes open? Only when its switch is "true", on mocks
// too (D-243, D-245: postponed, off by default), and customers can sign in at all (D-293).
export function oauthEnabled(provider: OauthProvider) {
  const flag =
    provider === "google"
      ? env.OAUTH_GOOGLE_ENABLED
      : env.OAUTH_FACEBOOK_ENABLED;
  return flag === "true" && customerSignInOpen();
}
