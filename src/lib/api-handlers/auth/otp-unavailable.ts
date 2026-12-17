import "server-only";

import { jsonErrorOf } from "@/lib/api-proxy/json-response";

// A site-wide SMS or email cap is used up (D-241): 503 OTP_UNAVAILABLE with Retry-After.
export function otpUnavailable(retryAfterSeconds: number, requestId: string) {
  const response = jsonErrorOf(
    503,
    "OTP_UNAVAILABLE",
    "Codes cannot be sent right now.",
    requestId,
  );
  response.headers.set("Retry-After", String(retryAfterSeconds));
  return response;
}
