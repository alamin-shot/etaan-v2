import { bearerUser } from "@/mocks/helpers/bearer-user";
import { ok } from "@/mocks/helpers/respond";
import { toPublicUser } from "@/mocks/helpers/users";
import type { MockHandler } from "@/types/mocks/handler";

// GET /auth/me with `Authorization: Bearer <access token>` → { user, session: { expiresAt } }.
// Expired → 401 TOKEN_EXPIRED (the client refreshes); missing/unknown/revoked → UNAUTHENTICATED.
export const getMe: MockHandler = async (request, { store }) => {
  const signedIn = await bearerUser(store, request);
  if (!signedIn.ok) return signedIn.response;
  return ok({
    user: toPublicUser(signedIn.user),
    session: { expiresAt: new Date(signedIn.expiresAt).toISOString() },
  });
};
