import { fail, ok } from "@/mocks/helpers/respond";
import { verifyAccessToken } from "@/mocks/helpers/tokens";
import { findUserById, toPublicUser } from "@/mocks/helpers/users";
import type { MockHandler } from "@/types/mocks/handler";

const BEARER = /^Bearer (\S+)$/;

// GET /auth/me with `Authorization: Bearer <access token>` → { user, session: { expiresAt } }.
// Expired → 401 TOKEN_EXPIRED (the client refreshes); missing/unknown/revoked → UNAUTHENTICATED.
export const getMe: MockHandler = async (request, { store }) => {
  const token = BEARER.exec(request.headers?.authorization ?? "")?.[1];
  const verdict = await verifyAccessToken(store, token);
  if (!verdict.ok) {
    return verdict.reason === "expired"
      ? fail(401, "TOKEN_EXPIRED", "Session expired.")
      : fail(401, "UNAUTHENTICATED", "Not signed in.");
  }
  const user = await findUserById(store, verdict.userId);
  if (!user) return fail(401, "UNAUTHENTICATED", "Not signed in.");
  return ok({
    user: toPublicUser(user),
    session: { expiresAt: new Date(verdict.expiresAt).toISOString() },
  });
};
