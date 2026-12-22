import "server-only";

import type { NextRequest } from "next/server";

import { forwardHeaders } from "@/lib/api-proxy/forward-headers";
import { USER_AGENT_MAX } from "@/constants/admin/session";

// Headers for staff calls to the backend: request id and client IP (D-121 delay, audit log), the
// browser's user agent (audit log, D-150, D-288) and, when signed in, the access token as a bearer
// token (server to server only).
export function staffHeaders(
  request: NextRequest,
  requestId: string,
  accessToken?: string,
) {
  const userAgent = request.headers.get("user-agent");
  return {
    ...forwardHeaders(request, requestId),
    ...(userAgent && {
      "x-client-user-agent": userAgent.slice(0, USER_AGENT_MAX),
    }),
    ...(accessToken && { authorization: `Bearer ${accessToken}` }),
  };
}
