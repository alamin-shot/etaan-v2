import { DEFAULT_MOCK_TOTP } from "@/mocks/admin/staff/data";
import {
  endChallenge,
  failChallenge,
  readChallenge,
} from "@/mocks/admin/auth/challenges";
import { startStaffSession } from "@/mocks/admin/auth/staff-session";
import { writeAudit } from "@/mocks/admin/audit/store";
import { findStaffById, toStaff } from "@/mocks/admin/staff/helpers";
import { fail, ok } from "@/mocks/helpers/respond";
import { validateInput } from "@/mocks/helpers/validate-input";
import { backendStaffVerifyRequestSchema } from "@/validations/api/admin/auth-schemas";
import type { MockHandler } from "@/types/mocks/handler";

// POST /admin/auth/verify-2fa { challengeId, code } → { staff, tokens }. The code is
// MOCK_TOTP_CODE (D-167). Wrong → CODE_WRONG; the 5th wrong code → CODE_TOO_MANY and the
// challenge is gone; unknown or expired challenge → CHALLENGE_EXPIRED.
export const staffVerify: MockHandler = async (
  request,
  { store, settings },
) => {
  const input = validateInput(backendStaffVerifyRequestSchema, request.body);
  if (!input.ok) return input.response;
  const { challengeId, code } = input.value;
  const challenge = await readChallenge(store, challengeId);
  const staff = challenge ? findStaffById(challenge.staffId) : undefined;
  if (!challenge || !staff) {
    return fail(401, "CHALLENGE_EXPIRED", "Sign in again.");
  }
  if (code !== (settings.totpCode ?? DEFAULT_MOCK_TOTP)) {
    const ended = await failChallenge(store, challengeId);
    return ended
      ? fail(401, "CODE_TOO_MANY", "Too many wrong codes.")
      : fail(401, "CODE_WRONG", "Wrong code.");
  }
  await endChallenge(store, challengeId);
  const tokens = await startStaffSession(
    store,
    staff.id,
    settings.accessTtlSeconds,
  );
  await writeAudit(store, {
    actor: { id: staff.id, name: staff.name, role: staff.role },
    action: "signedIn",
    entity: { type: "staff", id: staff.id, label: staff.name },
    changes: [],
    ip: request.headers?.["x-client-ip"] ?? null,
    userAgent: null,
  });
  return ok({ staff: await toStaff(store, staff), tokens });
};
