import { noContent } from "@/mocks/helpers/respond";
import { revokeByRefreshToken } from "@/mocks/helpers/token-rotation";
import { validateInput } from "@/mocks/helpers/validate-input";
import { backendLogoutRequestSchema } from "@/validations/api/auth/token-schemas";
import type { MockHandler } from "@/types/mocks/handler";

// POST /auth/logout { refreshToken?, reason } → 204. Ends the sign-in, so every access and
// refresh token from it stops working at once.
export const logoutSession: MockHandler = async (request, { store }) => {
  const input = validateInput(backendLogoutRequestSchema, request.body);
  if (!input.ok) return input.response;
  await revokeByRefreshToken(store, input.value.refreshToken);
  return noContent();
};
