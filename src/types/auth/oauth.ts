import type { z } from "zod";

import type {
  DEMO_OAUTH_CHOICES,
  OAUTH_ERRORS,
  OAUTH_PROVIDERS,
} from "@/constants/auth/oauth";
import type { oauthTxSchema } from "@/validations/api/auth/oauth-schemas";

export type OauthProvider = (typeof OAUTH_PROVIDERS)[number];
export type OauthError = (typeof OAUTH_ERRORS)[number];
export type DemoOauthChoice = (typeof DEMO_OAUTH_CHOICES)[number];

// The `oauth_tx` cookie: which provider, the state and PKCE verifier, and where to return.
export type OauthTx = z.infer<typeof oauthTxSchema>;

// The /login notice after a failed provider sign-in.
export type OauthNotice = { error: OauthError; provider: OauthProvider };
