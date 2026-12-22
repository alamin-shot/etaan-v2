import type { NextRequest } from "next/server";

import { clientIp } from "@/lib/rate-limit/client-ip";

// Headers passed on to the data source: request id and the visitor's IP, for the backend's own
// limits (D-288). `x-mock-fault` only in development (Part 2b §2);
// cookies are never forwarded on public reads (§11.10); no Accept-Language (English only, D-238).
export function forwardHeaders(request: NextRequest, requestId: string) {
  const headers: Record<string, string> = {
    "x-request-id": requestId,
    "x-client-ip": clientIp(request.headers),
  };
  const fault = request.headers.get("x-mock-fault");
  if (fault && process.env.NODE_ENV === "development")
    headers["x-mock-fault"] = fault;
  return headers;
}
