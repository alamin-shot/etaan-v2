import { OAUTH_COOKIE_PATH } from "@/constants/auth/oauth";
import type { OauthProvider } from "@/types/auth/oauth";

// Where the provider sends the visitor back: our callback on the host that started the sign-in,
// so previews and local ports work too. The provider only accepts URIs registered with it, so a
// forged Host header cannot send the code anywhere else.
export const oauthRedirectUri = (provider: OauthProvider, origin: string) =>
  new URL(`${OAUTH_COOKIE_PATH}/${provider}/callback`, origin).toString();
