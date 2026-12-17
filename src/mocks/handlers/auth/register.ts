import { isCommonPassword } from "@/lib/security/is-common-password";
import { deliver } from "@/mocks/helpers/mailbox";
import { createLink } from "@/mocks/helpers/one-time-links";
import { issueOtp } from "@/mocks/helpers/otp-codes";
import { hashPassword } from "@/mocks/helpers/password-hash";
import { savePending } from "@/mocks/helpers/pending-registration";
import { fail, noContent } from "@/mocks/helpers/respond";
import {
  ensureDemoUsers,
  findUserByEmail,
  createUser,
} from "@/mocks/helpers/users";
import { validateInput } from "@/mocks/helpers/validate-input";
import { registerRequestSchema } from "@/validations/api/auth/login-schemas";
import type { MockHandler } from "@/types/mocks/handler";

// POST /auth/register (D-141, D-237) → always 204, never signed in. Email: a new address gets a
// confirm link, a known one a "someone tried to sign up" email. Phone: an SMS code first; the
// account is created when the code is checked (otp/verify, purpose register).
export const registerUser: MockHandler = async (
  request,
  { store, now, settings },
) => {
  const input = validateInput(registerRequestSchema, request.body);
  if (!input.ok) return input.response;
  const { firstName, lastName, email, phone, password, acceptTerms } =
    input.value;
  if (!acceptTerms) {
    return fail(422, "TERMS_NOT_ACCEPTED", "Terms must be accepted.");
  }
  if (await isCommonPassword(password)) {
    return fail(422, "VALIDATION_FAILED", "Invalid request.", {
      password: ["PASSWORD_TOO_COMMON"],
    });
  }
  const passwordHash = await hashPassword(password);
  const acceptedTermsAt = now.toISOString();
  if (phone) {
    await savePending(store, phone, {
      firstName,
      lastName,
      passwordHash,
      acceptedTermsAt,
    });
    const code = await issueOtp(store, "register", phone, settings.otpCode);
    const sms = { type: "sign-in-code" as const, to: phone, link: null };
    await deliver(store, request, { ...sms, code }, now);
    return noContent();
  }
  const to = email ?? "";
  await ensureDemoUsers(store);
  if (await findUserByEmail(store, to)) {
    const attempt = { type: "sign-up-attempt" as const, to, code: null };
    await deliver(store, request, { ...attempt, link: null }, now);
    return noContent();
  }
  const user = await createUser(
    store,
    {
      firstName,
      lastName,
      email: to,
      phone: null,
      emailVerified: false,
      phoneVerified: false,
      passwordHash,
      acceptedTermsAt,
    },
    now,
  );
  const link = await createLink(store, "verify-email", user.id);
  await deliver(
    store,
    request,
    { type: "verify-email", to, link, code: null },
    now,
  );
  return noContent();
};
