import { deliver, listMailbox, mailboxIdOf } from "@/mocks/helpers/mailbox";
import { consumeLink, createLink } from "@/mocks/helpers/one-time-links";
import { fail, noContent, ok } from "@/mocks/helpers/respond";
import {
  ensureDemoUsers,
  findUserByEmail,
  findUserById,
  saveUser,
} from "@/mocks/helpers/users";
import { validateInput } from "@/mocks/helpers/validate-input";
import {
  resendVerificationRequestSchema,
  verifyEmailRequestSchema,
} from "@/validations/api/auth/password-schemas";
import type { MockHandler } from "@/types/mocks/handler";
import type { MockUserRecord } from "@/types/mocks/auth";
import type { MockContext } from "@/types/mocks/handler";
import type { DataSourceRequest } from "@/types/data-source/request";

// A new confirm link for an account whose email is not confirmed yet (also used by login).
export async function sendVerifyLink(
  request: DataSourceRequest,
  { store, now }: Pick<MockContext, "store" | "now">,
  user: MockUserRecord,
) {
  if (!user.email || user.emailVerified) return;
  const link = await createLink(store, "verify-email", user.id);
  const message = { type: "verify-email" as const, to: user.email, link };
  await deliver(store, request, { ...message, code: null }, now);
}

// POST /auth/email/verify → 204, or 400 TOKEN_INVALID for a used or unknown link.
export const verifyEmail: MockHandler = async (request, { store }) => {
  const input = validateInput(verifyEmailRequestSchema, request.body);
  if (!input.ok) return input.response;
  const userId = await consumeLink(store, "verify-email", input.value.token);
  const user = userId ? await findUserById(store, userId) : null;
  if (!user) return fail(400, "TOKEN_INVALID", "This link is not valid.");
  await saveUser(store, { ...user, emailVerified: true });
  return noContent();
};

// POST /auth/email/resend { email } → always 204 (D-237).
export const resendVerification: MockHandler = async (request, context) => {
  const input = validateInput(resendVerificationRequestSchema, request.body);
  if (!input.ok) return input.response;
  await ensureDemoUsers(context.store);
  const user = await findUserByEmail(context.store, input.value.email);
  if (user) await sendVerifyLink(request, context, user);
  return noContent();
};

// GET /demo/mailbox (mock only, D-229): this browser's messages.
export const getMailbox: MockHandler = async (request, { store }) => {
  const mailboxId = mailboxIdOf(request);
  const messages = mailboxId ? await listMailbox(store, mailboxId) : [];
  return ok({ messages });
};
