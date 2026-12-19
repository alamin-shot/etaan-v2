import "server-only";

import type { NextRequest } from "next/server";

import { env } from "@/config/env";
import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { jsonErrorOf, jsonNoContent } from "@/lib/api-proxy/json-response";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { isImmediateTag } from "@/lib/cache/is-immediate-tag";
import { refreshTags } from "@/lib/cache/refresh-tags";
import { clientIp } from "@/lib/rate-limit/client-ip";
import { rateLimit } from "@/lib/rate-limit/rate-limiter";
import { verifySignature } from "@/lib/security/verify-signature";
import { revalidateRequestSchema } from "@/validations/api/revalidate-schema";

const MAX_BODY = 8_192;

// Backend → storefront cache refresh (D-153, Part 7 §9). Signed instead of origin-checked.
// Without REVALIDATE_SECRET the route does not exist (404).
export async function revalidateTags(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const secret = env.REVALIDATE_SECRET;
  if (!secret) return jsonErrorOf(404, "NOT_FOUND", "Not found.", requestId);
  const limit = await rateLimit(
    RATE_LIMITS.revalidate,
    clientIp(request.headers),
  );
  if (!limit.allowed)
    return jsonErrorOf(429, "RATE_LIMITED", "Too many requests.", requestId);
  const raw = await request.text();
  const signed =
    raw.length <= MAX_BODY &&
    verifySignature(
      secret,
      request.headers.get("x-timestamp"),
      raw,
      request.headers.get("x-signature"),
    );
  if (!signed)
    return jsonErrorOf(401, "UNAUTHENTICATED", "Invalid signature.", requestId);
  let body: unknown = null;
  try {
    body = JSON.parse(raw);
  } catch {
    body = null;
  }
  const parsed = revalidateRequestSchema.safeParse(body);
  if (!parsed.success)
    return jsonErrorOf(422, "VALIDATION_FAILED", "Invalid request.", requestId);
  // Content tags can't be expired at once (D-265): say so instead of quietly refreshing later.
  if (parsed.data.immediate && !parsed.data.tags.every(isImmediateTag)) {
    return jsonErrorOf(
      422,
      "IMMEDIATE_NOT_ALLOWED",
      "Immediate refresh is only allowed for price, stock and existence tags.",
      requestId,
    );
  }
  refreshTags(parsed.data.tags);
  return jsonNoContent(requestId);
}
