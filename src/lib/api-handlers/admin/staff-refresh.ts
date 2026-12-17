import "server-only";

import type { NextRequest } from "next/server";

import {
  clearAdminCookies,
  readAdminCookies,
  setAdminCookies,
} from "@/lib/admin/admin-cookies";
import { staffHeaders } from "@/lib/admin/staff-headers";
import { guardStateChange } from "@/lib/api-proxy/guard-state-change";
import {
  jsonError,
  jsonErrorOf,
  jsonNoContent,
} from "@/lib/api-proxy/json-response";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { backendRefreshResponseSchema } from "@/validations/api/auth/token-schemas";

// Asks the backend for new staff tokens. Used by POST (client) and GET (proxy redirect).
export async function rotateStaffTokens(
  request: NextRequest,
  requestId: string,
) {
  const { refreshToken } = readAdminCookies(request);
  if (!refreshToken) return null;
  return callDataSource(
    {
      method: "POST",
      path: "/admin/auth/refresh",
      body: { refreshToken },
      headers: staffHeaders(request, requestId),
    },
    backendRefreshResponseSchema,
  );
}

// POST /api/admin/auth/refresh → 204 + new cookies. 401/403 = the session is over (idle, 8 h
// cap or revoked): cookies cleared, no retry. Network/5xx keep the cookies (§12.6).
export async function staffRefresh(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const rejected = await guardStateChange(request, requestId);
  if (rejected) return rejected;
  const result = await rotateStaffTokens(request, requestId);
  if (!result) {
    return clearAdminCookies(
      jsonErrorOf(401, "UNAUTHENTICATED", "Not signed in.", requestId),
    );
  }
  if (result.ok)
    return setAdminCookies(jsonNoContent(requestId), result.data.tokens);
  const response = jsonError(result.error, requestId);
  const ended = result.error.status === 401 || result.error.status === 403;
  return ended ? clearAdminCookies(response) : response;
}
