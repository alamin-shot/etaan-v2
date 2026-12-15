import { fail, ok } from "@/mocks/helpers/respond";
import { rotateRefreshToken } from "@/mocks/helpers/token-rotation";
import { validateInput } from "@/mocks/helpers/validate-input";
import { backendRefreshRequestSchema } from "@/validations/api/auth/token-schemas";
import type { MockHandler } from "@/types/mocks/handler";

// POST /auth/refresh { refreshToken } → { tokens }. Invalid, expired or reused token → 401
// (reuse also ends the whole sign-in, token-rotation.ts). One generic answer for all three.
export const refreshSession: MockHandler = async (
  request,
  { store, settings },
) => {
  const input = validateInput(backendRefreshRequestSchema, request.body);
  if (!input.ok) return input.response;
  const outcome = await rotateRefreshToken(
    store,
    input.value.refreshToken,
    settings.accessTtlSeconds,
  );
  return outcome.ok
    ? ok({ tokens: outcome.tokens })
    : fail(401, "UNAUTHENTICATED", "Session ended.");
};
