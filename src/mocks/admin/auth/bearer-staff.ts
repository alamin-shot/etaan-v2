import { findStaffById, toStaff } from "@/mocks/admin/staff/helpers";
import { fail } from "@/mocks/helpers/respond";
import { verifyAccessToken } from "@/mocks/helpers/tokens";
import type { PermissionCode } from "@/types/admin/staff";
import type { DataSourceRequest } from "@/types/data-source/request";
import type { MockStore } from "@/types/mocks/store";

const BEARER = /^Bearer (\S+)$/;

// The staff member behind `Authorization: Bearer <token>`. A customer token is not a staff
// sign-in → 401 like a missing one. Expired → TOKEN_EXPIRED so the client refreshes.
export async function bearerStaff(
  store: MockStore,
  request: DataSourceRequest,
) {
  const token = BEARER.exec(request.headers?.authorization ?? "")?.[1];
  const verdict = await verifyAccessToken(store, token);
  if (!verdict.ok && verdict.reason === "expired") {
    return {
      ok: false as const,
      response: fail(401, "TOKEN_EXPIRED", "Session expired."),
    };
  }
  const record = verdict.ok ? findStaffById(verdict.userId) : undefined;
  if (!verdict.ok || !record) {
    return {
      ok: false as const,
      response: fail(401, "UNAUTHENTICATED", "Not signed in."),
    };
  }
  return {
    ok: true as const,
    staff: await toStaff(store, record),
    expiresAt: verdict.expiresAt,
  };
}

// The backend checks permissions again, whatever our server did (D-149, defence in depth).
export async function requireStaffPermission(
  store: MockStore,
  request: DataSourceRequest,
  code: PermissionCode,
) {
  const auth = await bearerStaff(store, request);
  if (!auth.ok) return auth;
  if (!auth.staff.permissions.includes(code)) {
    return {
      ok: false as const,
      response: fail(403, "FORBIDDEN", "Forbidden."),
    };
  }
  return auth;
}
