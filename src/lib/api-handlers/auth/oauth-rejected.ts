import "server-only";

import { jsonErrorOf } from "@/lib/api-proxy/json-response";

// The guard's refusal in the standard error shape (404 unknown/off provider, 429 too many).
export function oauthRejected(
  status: number,
  retryAfter: number,
  requestId: string,
) {
  if (status === 404) {
    return jsonErrorOf(404, "NOT_FOUND", "Not found.", requestId);
  }
  const response = jsonErrorOf(
    429,
    "RATE_LIMITED",
    "Too many requests.",
    requestId,
  );
  response.headers.set("Retry-After", String(retryAfter));
  return response;
}
