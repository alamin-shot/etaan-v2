import { z } from "zod";

import { DEMO_OAUTH_CHOICES, OAUTH_PROVIDERS } from "@/constants/auth/oauth";

// Google/Facebook sign-in, backend ↔ BFF only (D-243, pending backend agreement). The browser
// never sees these bodies: it only follows redirects.
export const oauthProviderSchema = z.enum(OAUTH_PROVIDERS);

const token = z.string().min(16).max(512);

// POST /auth/oauth/{p}/start → { url }: the provider's sign-in page. We create `state` and the
// PKCE pair; the backend adds its client id and the scopes.
export const oauthStartRequestSchema = z.object({
  redirectUri: z.url(),
  state: token,
  codeChallenge: token,
  codeChallengeMethod: z.literal("S256"),
});

// An https URL; on mocks a path to the demo provider page.
export const oauthStartResponseSchema = z.object({
  url: z
    .string()
    .refine((url) => url.startsWith("https://") || url.startsWith("/demo/")),
});

// POST /auth/oauth/{p}/callback → { user, isNew, tokens } (backendLoginResponseSchema).
// 422 OAUTH_EMAIL_UNVERIFIED, 422 OAUTH_NO_EMAIL, 400 OAUTH_FAILED (bad code or verifier).
export const oauthCallbackRequestSchema = z.object({
  code: z.string().min(1).max(2048),
  codeVerifier: token,
  redirectUri: z.url(),
});

// The `oauth_tx` cookie, checked when it comes back.
export const oauthTxSchema = z.object({
  provider: oauthProviderSchema,
  state: token,
  verifier: token,
  returnTo: z.string().max(2048),
});

// GET /demo/oauth/{p} (mock only): the links the fake provider page shows.
export const demoOauthQuerySchema = z.object({
  state: token,
  redirect_uri: z.url(),
  code_challenge: token,
});

export const demoOauthResponseSchema = z.object({
  choices: z.array(
    z.object({ choice: z.enum(DEMO_OAUTH_CHOICES), href: z.url() }),
  ),
  cancelHref: z.url(),
});
