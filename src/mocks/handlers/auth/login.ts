import { sendVerifyLink } from "@/mocks/handlers/auth/email";
import { burnPasswordCheck } from "@/mocks/helpers/dummy-password";
import { verifyPassword } from "@/mocks/helpers/password-hash";
import { fail, ok } from "@/mocks/helpers/respond";
import { signIn } from "@/mocks/helpers/user-sessions";
import {
  ensureDemoUsers,
  findUserByEmail,
  findUserByPhone,
  toPublicUser,
} from "@/mocks/helpers/users";
import { validateInput } from "@/mocks/helpers/validate-input";
import { loginRequestSchema } from "@/validations/api/auth/login-schemas";
import type { MockHandler } from "@/types/mocks/handler";

// POST /auth/login → { user, tokens } (API-CONTRACTS "Backend ↔ BFF auth"). Unknown account,
// no password, or a wrong one: the same 401 after the same work (no enumeration, Part 3 §6).
// Right password but email not confirmed: 403 EMAIL_NOT_VERIFIED and a new link (D-237).
export const loginUser: MockHandler = async (request, context) => {
  const { store, settings } = context;
  const input = validateInput(loginRequestSchema, request.body);
  if (!input.ok) return input.response;
  const { email, phone, password, remember } = input.value;
  await ensureDemoUsers(store);
  const user = email
    ? await findUserByEmail(store, email)
    : await findUserByPhone(store, phone ?? "");
  const valid = user?.passwordHash
    ? await verifyPassword(password, user.passwordHash)
    : await burnPasswordCheck(password);
  if (!user || !valid) {
    return fail(401, "UNAUTHENTICATED", "Invalid sign-in details.");
  }
  if (email && !user.emailVerified) {
    await sendVerifyLink(request, context, user);
    return fail(403, "EMAIL_NOT_VERIFIED", "Email not confirmed.");
  }
  const tokens = await signIn(store, {
    userId: user.id,
    remember,
    accessTtlSeconds: settings.accessTtlSeconds,
  });
  return ok({ user: toPublicUser(user), tokens });
};
