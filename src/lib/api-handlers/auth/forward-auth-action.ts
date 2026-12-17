import "server-only";

import type { NextRequest } from "next/server";
import { z } from "zod";

import { guardStateChange } from "@/lib/api-proxy/guard-state-change";
import { jsonError, jsonNoContent } from "@/lib/api-proxy/json-response";
import { readJsonBody } from "@/lib/api-proxy/read-json-body";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { tooManyRequests } from "@/lib/api-proxy/too-many-requests";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import { checkLimits } from "@/lib/api-handlers/auth/check-limits";
import { passwordTooCommon } from "@/lib/api-handlers/auth/password-too-common";
import { authForwardHeaders } from "@/lib/auth/auth-forward-headers";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { isCommonPassword } from "@/lib/security/is-common-password";
import type { AuthActionConfig } from "@/types/api-handlers/auth-action";

// Register, forgot/reset password, verify/resend email: origin → BotID (when set) → Zod (§7.4)
// → limits (D-090) → common password (D-094) → backend → 204. Answers never say whether an account
// exists (Part 3 §6); the backend decides what to send.
export async function forwardAuthAction<S extends z.ZodType>(
  request: NextRequest,
  config: AuthActionConfig<S>,
) {
  const requestId = requestIdOf(request.headers);
  const rejected = await guardStateChange(request, requestId, config.botLevel);
  if (rejected) return rejected;
  const parsed = config.schema.safeParse(await readJsonBody(request));
  if (!parsed.success) return validationFailed(parsed.error, requestId);
  const limited = await checkLimits(request, parsed.data, config.limits);
  if (limited) return tooManyRequests(limited.retryAfterSeconds, requestId);
  const password = config.password?.(parsed.data);
  if (password && (await isCommonPassword(password))) {
    return passwordTooCommon(requestId);
  }
  const result = await callDataSource(
    {
      method: "POST",
      path: config.path,
      body: parsed.data,
      headers: authForwardHeaders(request, requestId),
    },
    z.undefined(),
  );
  return result.ok
    ? jsonNoContent(requestId)
    : jsonError(result.error, requestId);
}
