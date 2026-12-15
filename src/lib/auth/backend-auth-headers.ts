import "server-only";

import type { NextRequest } from "next/server";

import { forwardHeaders } from "@/lib/api-proxy/forward-headers";

// Headers for a backend call made on behalf of a signed-in user: the access token as a bearer
// token (server to server only; the browser never sees it).
export function backendAuthHeaders(
  request: NextRequest,
  requestId: string,
  accessToken: string,
) {
  return {
    ...forwardHeaders(request, requestId),
    authorization: `Bearer ${accessToken}`,
  };
}
