import "server-only";

import type { NextRequest } from "next/server";

import { authForwardHeaders } from "@/lib/auth/auth-forward-headers";

// A signed-in account call: the usual headers (plus the demo mailbox id on mocks) and the access
// token as a bearer token, server to server only.
export function accountHeaders(
  request: NextRequest,
  requestId: string,
  accessToken: string,
) {
  return {
    ...authForwardHeaders(request, requestId),
    authorization: `Bearer ${accessToken}`,
  };
}
