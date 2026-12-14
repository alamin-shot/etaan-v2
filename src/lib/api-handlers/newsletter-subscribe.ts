import "server-only";

import type { NextRequest } from "next/server";
import { z } from "zod";

import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { forwardHeaders } from "@/lib/api-proxy/forward-headers";
import {
  jsonError,
  jsonErrorOf,
  jsonNoContent,
} from "@/lib/api-proxy/json-response";
import { readJsonBody } from "@/lib/api-proxy/read-json-body";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { tooManyRequests } from "@/lib/api-proxy/too-many-requests";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { clientIp } from "@/lib/rate-limit/client-ip";
import { rateLimit } from "@/lib/rate-limit/rate-limiter";
import { hashKey } from "@/lib/security/hash-key";
import { isBotRequest } from "@/lib/security/bot-check";
import { isSameOrigin } from "@/lib/security/is-same-origin";
import { newsletterRequestSchema } from "@/validations/api/newsletter-request-schema";

// POST /api/newsletter/subscribe: origin → BotID Basic → Zod again (§7.4) → limits (D-145, D-215).
export async function newsletterSubscribe(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  if (!isSameOrigin(request.headers)) {
    return jsonErrorOf(403, "FORBIDDEN", "Forbidden.", requestId);
  }
  if (await isBotRequest("basic")) {
    return jsonErrorOf(403, "FORBIDDEN", "Forbidden.", requestId);
  }
  const parsed = newsletterRequestSchema.safeParse(await readJsonBody(request));
  if (!parsed.success) {
    const fieldErrors = z.flattenError(parsed.error).fieldErrors;
    const codes = Object.fromEntries(
      Object.keys(fieldErrors).map((key) => [key, ["INVALID"]]),
    );
    return jsonError(
      {
        status: 422,
        code: "VALIDATION_FAILED",
        message: "Invalid request.",
        fieldErrors: codes,
        isNetwork: false,
        isCancelled: false,
      },
      requestId,
    );
  }
  const byIp = await rateLimit(
    RATE_LIMITS.newsletterIp,
    clientIp(request.headers),
  );
  if (!byIp.allowed) return tooManyRequests(byIp.retryAfterSeconds, requestId);
  // Same email again today: answer exactly like a first sign-up, so nobody can learn who is listed.
  const byEmail = await rateLimit(
    RATE_LIMITS.newsletterEmail,
    await hashKey(parsed.data.email),
  );
  if (!byEmail.allowed) return jsonNoContent(requestId);
  // Site-wide daily email budget; counted after the repeat check, which sends no email.
  const global = await rateLimit(RATE_LIMITS.newsletterGlobal, "all");
  if (!global.allowed) {
    return tooManyRequests(global.retryAfterSeconds, requestId);
  }
  const result = await callDataSource(
    {
      method: "POST",
      path: "/newsletter/subscribe",
      body: parsed.data,
      headers: forwardHeaders(request, requestId),
    },
    z.undefined(),
  );
  return result.ok
    ? jsonNoContent(requestId)
    : jsonError(result.error, requestId);
}
