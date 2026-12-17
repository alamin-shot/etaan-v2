import { fail } from "@/mocks/helpers/respond";
import { verifyAccessToken } from "@/mocks/helpers/tokens";
import { findUserById } from "@/mocks/helpers/users";
import type { DataSourceRequest } from "@/types/data-source/request";
import type { MockStore } from "@/types/mocks/store";

const BEARER = /^Bearer (\S+)$/;

// The signed-in user of a mock call (`Authorization: Bearer <access token>`), or the 401 to send:
// expired → TOKEN_EXPIRED (the client refreshes), missing/unknown/revoked → UNAUTHENTICATED.
export async function bearerUser(store: MockStore, request: DataSourceRequest) {
  const token = BEARER.exec(request.headers?.authorization ?? "")?.[1];
  const verdict = await verifyAccessToken(store, token);
  if (!verdict.ok) {
    return {
      ok: false as const,
      response:
        verdict.reason === "expired"
          ? fail(401, "TOKEN_EXPIRED", "Session expired.")
          : fail(401, "UNAUTHENTICATED", "Not signed in."),
    };
  }
  const user = await findUserById(store, verdict.userId);
  if (!user) {
    return {
      ok: false as const,
      response: fail(401, "UNAUTHENTICATED", "Not signed in."),
    };
  }
  return { ok: true as const, user, expiresAt: verdict.expiresAt };
}
