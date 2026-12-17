import "server-only";

import { env } from "@/config/env";
import type { OauthProvider } from "@/types/auth/oauth";

// Is this provider's button shown and its routes open? On mocks always (demo provider page,
// D-227 Q6); otherwise only when its switch is "true" (D-243).
export function oauthEnabled(provider: OauthProvider) {
  if (env.MOCK_BACKEND === "true") return true;
  const flag =
    provider === "google"
      ? env.OAUTH_GOOGLE_ENABLED
      : env.OAUTH_FACEBOOK_ENABLED;
  return flag === "true";
}
