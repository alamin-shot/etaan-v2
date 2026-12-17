import "server-only";

import type { NextRequest } from "next/server";
import { z } from "zod";

import { forwardHeaders } from "@/lib/api-proxy/forward-headers";
import { guardStateChange } from "@/lib/api-proxy/guard-state-change";
import { jsonNoContent } from "@/lib/api-proxy/json-response";
import { readJsonBody } from "@/lib/api-proxy/read-json-body";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import { clearAuthCookies } from "@/lib/auth/clear-auth-cookies";
import { readAuthCookies } from "@/lib/auth/read-auth-cookies";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { logoutRequestSchema } from "@/validations/api/auth/logout-schema";

// POST /api/auth/logout { reason }: the backend ends the sign-in, then cookies are cleared.
// Always 204 once the request is valid: even if the backend call fails, this browser is signed
// out (its cookies are gone). Drafts are the client's job (D-020).
export async function logout(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const rejected = await guardStateChange(request, requestId);
  if (rejected) return rejected;
  const parsed = logoutRequestSchema.safeParse(await readJsonBody(request));
  if (!parsed.success) return validationFailed(parsed.error, requestId);
  const { refreshToken } = readAuthCookies(request);
  await callDataSource(
    {
      method: "POST",
      path: "/auth/logout",
      body: { refreshToken, reason: parsed.data.reason },
      headers: forwardHeaders(request, requestId),
    },
    z.undefined(),
  );
  return clearAuthCookies(jsonNoContent(requestId));
}
