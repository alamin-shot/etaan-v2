import { clientRequest } from "@/lib/http/client-request";
import { userResponseSchema } from "@/validations/api/auth/user-schema";
import type { LoginRequest } from "@/types/api/auth";

// Browser: POST /api/auth/login → { user }; the tokens arrive as httpOnly cookies (§11.9).
export function loginWithPassword(body: LoginRequest) {
  return clientRequest(
    { method: "POST", url: "/auth/login", data: body },
    userResponseSchema,
  );
}
