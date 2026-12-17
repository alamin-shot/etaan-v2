import { OAUTH_COOKIE_PATH } from "@/constants/auth/oauth";
import type { OauthProvider } from "@/types/auth/oauth";

// Where the provider sends the visitor back: our callback on an allowed origin
// (`oauthRedirectOrigin`, D-246). The provider also accepts only URIs registered with it.
export const oauthRedirectUri = (provider: OauthProvider, origin: string) =>
  new URL(`${OAUTH_COOKIE_PATH}/${provider}/callback`, origin).toString();
