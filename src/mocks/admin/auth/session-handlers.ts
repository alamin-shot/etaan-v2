import { bearerStaff } from "@/mocks/admin/auth/bearer-staff";
import {
  capStaffTokens,
  liveStaffSession,
} from "@/mocks/admin/auth/staff-session";
import { writeAudit } from "@/mocks/admin/audit/store";
import { findStaffById } from "@/mocks/admin/staff/helpers";
import { fail, noContent, ok } from "@/mocks/helpers/respond";
import {
  revokeByRefreshToken,
  rotateRefreshToken,
} from "@/mocks/helpers/token-rotation";
import { validateInput } from "@/mocks/helpers/validate-input";
import { backendStaffLogoutRequestSchema } from "@/validations/api/admin/auth-schemas";
import { backendRefreshRequestSchema } from "@/validations/api/auth/token-schemas";
import type { MockHandler } from "@/types/mocks/handler";

// POST /admin/auth/refresh { refreshToken } → { tokens }: only staff sign-ins younger than 8 h.
export const staffRefresh: MockHandler = async (
  request,
  { store, settings },
) => {
  const input = validateInput(backendRefreshRequestSchema, request.body);
  if (!input.ok) return input.response;
  const session = await liveStaffSession(store, input.value.refreshToken);
  if (!session) return fail(401, "UNAUTHENTICATED", "Session ended.");
  const outcome = await rotateRefreshToken(
    store,
    input.value.refreshToken,
    settings.accessTtlSeconds,
  );
  return outcome.ok
    ? ok({ tokens: capStaffTokens(outcome.tokens, session.startedAt) })
    : fail(401, "UNAUTHENTICATED", "Session ended.");
};

// POST /admin/auth/logout { refreshToken?, reason } → 204; ends the sign-in and logs it.
export const staffLogout: MockHandler = async (request, { store }) => {
  const input = validateInput(backendStaffLogoutRequestSchema, request.body);
  if (!input.ok) return input.response;
  const { refreshToken } = input.value;
  const session = refreshToken
    ? await liveStaffSession(store, refreshToken)
    : null;
  const staff = session ? findStaffById(session.staffId) : undefined;
  await revokeByRefreshToken(store, refreshToken);
  if (staff) {
    await writeAudit(store, {
      actor: { id: staff.id, name: staff.name, role: staff.role },
      action: "signedOut",
      entity: { type: "staff", id: staff.id, label: staff.name },
      changes: [],
      ip: null,
      userAgent: null,
    });
  }
  return noContent();
};

// GET /admin/auth/me → { staff, session }.
export const staffMe: MockHandler = async (request, { store }) => {
  const auth = await bearerStaff(store, request);
  if (!auth.ok) return auth.response;
  return ok({
    staff: auth.staff,
    session: { expiresAt: new Date(auth.expiresAt).toISOString() },
  });
};
