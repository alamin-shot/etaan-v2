import { createChallenge } from "@/mocks/admin/auth/challenges";
import {
  clearFailures,
  delayFor,
  failureCount,
  recordFailure,
  wait,
} from "@/mocks/admin/auth/login-delay";
import { findStaffByEmail, passwordMatches } from "@/mocks/admin/staff/helpers";
import { fail, ok } from "@/mocks/helpers/respond";
import { validateInput } from "@/mocks/helpers/validate-input";
import { staffLoginRequestSchema } from "@/validations/api/admin/auth-schemas";
import type { MockHandler } from "@/types/mocks/handler";

// POST /admin/auth/login { email, password } → { challengeId, expiresAt } (plan 16 §3).
// Wrong email or wrong password → the same 401 (no enumeration, D-251). The D-121 delay runs
// before the answer, per account + IP (`x-client-ip` from our server).
export const staffLogin: MockHandler = async (request, { store }) => {
  const input = validateInput(staffLoginRequestSchema, request.body);
  if (!input.ok) return input.response;
  const { email, password } = input.value;
  const ip = request.headers?.["x-client-ip"] ?? "local";
  await wait(delayFor(await failureCount(store, email, ip)));
  const staff = findStaffByEmail(email);
  if (!(await passwordMatches(staff, password)) || !staff) {
    await recordFailure(store, email, ip);
    return fail(
      401,
      "INVALID_CREDENTIALS",
      "Email or password is not correct.",
    );
  }
  await clearFailures(store, email, ip);
  return ok(await createChallenge(store, staff.id));
};
