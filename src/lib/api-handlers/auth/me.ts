import "server-only";

import type { NextRequest } from "next/server";

import {
  jsonData,
  jsonError,
  jsonErrorOf,
} from "@/lib/api-proxy/json-response";
import { requestIdOf } from "@/lib/api-proxy/request-id";
import { backendAuthHeaders } from "@/lib/auth/backend-auth-headers";
import { readAuthCookies } from "@/lib/auth/read-auth-cookies";
import { callDataSource } from "@/lib/data-source/call-data-source";
import { meResponseSchema } from "@/validations/api/auth/user-schema";

const SIGNED_OUT = { user: null, session: null };

// GET /api/auth/me. No cookies → 200 signed out (no backend call). `at` gone but `rt` still
// there → 401 TOKEN_EXPIRED, so the client refreshes (§12) and asks again. Otherwise the
// backend answers with the access token as bearer; its 401 TOKEN_EXPIRED passes through.
export async function me(request: NextRequest) {
  const requestId = requestIdOf(request.headers);
  const { accessToken, refreshToken } = readAuthCookies(request);
  if (!accessToken && !refreshToken) {
    return jsonData(SIGNED_OUT, undefined, requestId);
  }
  if (!accessToken) {
    return jsonErrorOf(401, "TOKEN_EXPIRED", "Session expired.", requestId);
  }
  const result = await callDataSource(
    {
      method: "GET",
      path: "/auth/me",
      headers: backendAuthHeaders(request, requestId, accessToken),
    },
    meResponseSchema,
  );
  return result.ok
    ? jsonData(result.data, undefined, requestId)
    : jsonError(result.error, requestId);
}
