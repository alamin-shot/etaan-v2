import { isCommonPassword } from "@/lib/security/is-common-password";
import { deliver } from "@/mocks/helpers/mailbox";
import { consumeLink, createLink } from "@/mocks/helpers/one-time-links";
import { hashPassword } from "@/mocks/helpers/password-hash";
import { fail, noContent } from "@/mocks/helpers/respond";
import { revokeAllSessions } from "@/mocks/helpers/user-sessions";
import {
  ensureDemoUsers,
  findUserByEmail,
  findUserById,
  saveUser,
} from "@/mocks/helpers/users";
import { validateInput } from "@/mocks/helpers/validate-input";
import {
  forgotPasswordRequestSchema,
  resetPasswordRequestSchema,
} from "@/validations/api/auth/password-schemas";
import type { MockHandler } from "@/types/mocks/handler";

// POST /auth/password/forgot → always 204; only a known email gets a reset link.
export const forgotPassword: MockHandler = async (request, { store, now }) => {
  const input = validateInput(forgotPasswordRequestSchema, request.body);
  if (!input.ok) return input.response;
  await ensureDemoUsers(store);
  const user = await findUserByEmail(store, input.value.email);
  if (user) {
    const link = await createLink(store, "reset-password", user.id);
    const to = input.value.email;
    await deliver(
      store,
      request,
      { type: "reset-password", to, link, code: null },
      now,
    );
  }
  return noContent();
};

// POST /auth/password/reset → 204; the link proves the email, so it counts as confirmed. Every
// sign-in of the account ends (Part 3 §2). Used or unknown link → 400 TOKEN_INVALID.
export const resetPassword: MockHandler = async (request, { store }) => {
  const input = validateInput(resetPasswordRequestSchema, request.body);
  if (!input.ok) return input.response;
  const { token, password } = input.value;
  if (await isCommonPassword(password)) {
    return fail(422, "VALIDATION_FAILED", "Invalid request.", {
      password: ["PASSWORD_TOO_COMMON"],
    });
  }
  const userId = await consumeLink(store, "reset-password", token);
  const user = userId ? await findUserById(store, userId) : null;
  if (!user) return fail(400, "TOKEN_INVALID", "This link is not valid.");
  await saveUser(store, {
    ...user,
    passwordHash: await hashPassword(password),
    emailVerified: true,
  });
  await revokeAllSessions(store, user.id);
  return noContent();
};
