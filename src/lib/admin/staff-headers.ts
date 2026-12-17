import "server-only";

import type { NextRequest } from "next/server";

import { forwardHeaders } from "@/lib/api-proxy/forward-headers";
import { clientIp } from "@/lib/rate-limit/client-ip";

// Headers for staff calls to the backend: request id, the client IP (D-121 delay and the audit
// log, D-150) and, when signed in, the access token as a bearer token (server to server only).
export function staffHeaders(
  request: NextRequest,
  requestId: string,
  accessToken?: string,
) {
  return {
    ...forwardHeaders(request, requestId),
    "x-client-ip": clientIp(request.headers),
    ...(accessToken && { authorization: `Bearer ${accessToken}` }),
  };
}
