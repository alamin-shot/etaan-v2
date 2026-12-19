import "server-only";

import type { NextRequest } from "next/server";
import { z } from "zod";

import { clearAdminCookies, readAdminCookies } from "@/lib/admin/admin-cookies";
import { staffHeaders } from "@/lib/admin/staff-headers";
import { guardStateChange } from "@/lib/api-proxy/guard-state-change";
import { jsonNoContent } from "@/lib/api-proxy/json-response";
import { readJsonBody } from "@/lib/api-proxy/read-json-body";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { validationFailed } from "@/lib/api-proxy/validation-failed";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { staffLogoutRequestSchema } from "@/validations/api/admin/auth-schemas";

// POST /admin/api/auth/logout { reason }: the backend ends the sign-in (and logs it), then the
// cookies are cleared. Always 204 once valid: this browser is signed out either way.
export async function staffLogout(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const rejected = await guardStateChange(request, requestId);
  if (rejected) return rejected;
  const parsed = staffLogoutRequestSchema.safeParse(
    await readJsonBody(request),
  );
  if (!parsed.success) return validationFailed(parsed.error, requestId);
  const { refreshToken } = readAdminCookies(request);
  await callDataSource(
    {
      method: "POST",
      path: "/admin/auth/logout",
      body: { refreshToken, reason: parsed.data.reason },
      headers: staffHeaders(request, requestId),
    },
    z.undefined(),
  );
  return clearAdminCookies(jsonNoContent(requestId));
}
