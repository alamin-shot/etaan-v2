import { clientRequest } from "@/lib/http/client-request";
import { userResponseSchema } from "@/validations/api/auth/user-schema";
import type { ProfileUpdate } from "@/types/api/account";

// Browser: PATCH /api/account/profile { firstName, lastName } → { user } (D-247).
export function updateProfile(body: ProfileUpdate) {
  return clientRequest(
    { method: "PATCH", url: "/account/profile", data: body },
    userResponseSchema,
  );
}
