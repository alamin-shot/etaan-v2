import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";

const MAX_SKEW_MS = 5 * 60_000;

// HMAC-SHA256 over "<timestamp>.<raw body>" with the shared secret (D-153). The timestamp
// (Unix seconds) must be within ±5 minutes, so a captured request cannot be replayed later.
export function verifySignature(
  secret: string,
  timestamp: string | null,
  rawBody: string,
  signature: string | null,
  nowMs = Date.now(),
) {
  if (!timestamp || !signature || !/^\d{9,11}$/.test(timestamp)) return false;
  if (Math.abs(nowMs - Number(timestamp) * 1000) > MAX_SKEW_MS) return false;
  const expected = createHmac("sha256", secret)
    .update(`${timestamp}.${rawBody}`)
    .digest();
  const given = Buffer.from(signature.replace(/^sha256=/, ""), "hex");
  return given.length === expected.length && timingSafeEqual(given, expected);
}
