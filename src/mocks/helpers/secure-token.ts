import { createHash, randomBytes } from "node:crypto";

// Opaque random token (256 bits, base64url) like a real backend's; never derived from user data.
export function newToken(): string {
  return randomBytes(32).toString("base64url");
}

// Store key for a token: its SHA-256, so the store never holds a usable token.
export function tokenDigest(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function newId(prefix: string): string {
  return `${prefix}_${randomBytes(9).toString("base64url")}`;
}
