import { clientRequest } from "@/lib/http/client-request";
import { meResponseSchema } from "@/validations/api/auth/user-schema";

// Browser: GET /api/auth/me. An expired access token is refreshed through the bucket (§12).
export function getMe(signal?: AbortSignal) {
  return clientRequest(
    { method: "GET", url: "/auth/me", signal },
    meResponseSchema,
  );
}
