import "server-only";

import { createHash, randomBytes } from "node:crypto";

// Random URL-safe tokens for OAuth `state` and the PKCE verifier (32 bytes = 43 characters),
// and the S256 challenge the provider gets instead of the verifier (RFC 7636).
export const randomUrlToken = () => randomBytes(32).toString("base64url");

export const pkceChallenge = (verifier: string) =>
  createHash("sha256").update(verifier).digest("base64url");
