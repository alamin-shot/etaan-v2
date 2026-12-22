import "server-only";

import type { NextRequest } from "next/server";
import { z } from "zod";

import { features } from "@/config/features";
import { RATE_LIMITS } from "@/constants/security/rate-limits";
import { forwardHeaders } from "@/lib/api-proxy/forward-headers";
import { guardStateChange } from "@/lib/api-proxy/guard-state-change";
import {
  jsonError,
  jsonErrorOf,
  jsonNoContent,
} from "@/lib/api-proxy/json-response";
import { readJsonBody } from "@/lib/api-proxy/read-json-body";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { tooManyRequests } from "@/lib/api-proxy/too-many-requests";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { clientIp } from "@/lib/rate-limit/client-ip";
import { rateLimit } from "@/lib/rate-limit/rate-limiter";
import { hashKey } from "@/lib/security/hash-key";
import { newsletterRequestSchema } from "@/validations/api/newsletter-request-schema";

// POST /api/newsletter/subscribe: origin → BotID Basic → Zod again (§7.4) → limits (D-145, D-215).
export async function newsletterSubscribe(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  if (!features.newsletter) {
    return jsonErrorOf(404, "NOT_FOUND", "Not available.", requestId);
  }
  const rejected = await guardStateChange(request, requestId, "basic");
  if (rejected) return rejected;
  const parsed = newsletterRequestSchema.safeParse(await readJsonBody(request));
  if (!parsed.success) return validationFailed(parsed.error, requestId);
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
