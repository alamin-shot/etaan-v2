import "server-only";

import { jsonErrorOf } from "@/lib/api-proxy/json-response";

// 429 with Retry-After, in the standard error shape.
export function tooManyRequests(retryAfterSeconds: number, requestId: string) {
  const response = jsonErrorOf(
    429,
    "RATE_LIMITED",
    "Too many requests.",
    requestId,
  );
  response.headers.set("Retry-After", String(retryAfterSeconds));
  return response;
}
