import { deliver } from "@/mocks/helpers/mailbox";
import { takePending } from "@/mocks/helpers/pending-registration";
import { noContent, ok } from "@/mocks/helpers/respond";
import { signIn } from "@/mocks/helpers/user-sessions";
import {
  createUser,
  ensureDemoUsers,
  findUserByPhone,
  saveUser,
  toPublicUser,
} from "@/mocks/helpers/users";
import type { DataSourceRequest } from "@/types/data-source/request";
import type { MockContext } from "@/types/mocks/handler";

const EMPTY = {
  firstName: "",
  lastName: "",
  email: null,
  emailVerified: false,
  passwordHash: null,
  acceptedTermsAt: null,
};

// Phone sign-in after a correct code: unknown phone = new account without a name (D-091).
export async function finishPhoneLogin(
  { store, settings, now }: MockContext,
  phone: string,
  remember: boolean,
) {
  await ensureDemoUsers(store);
  const found = await findUserByPhone(store, phone);
  const user = found
    ? { ...found, phoneVerified: true }
    : await createUser(store, { ...EMPTY, phone, phoneVerified: true }, now);
  if (found) await saveUser(store, user);
  const tokens = await signIn(store, {
    userId: user.id,
    remember,
    accessTtlSeconds: settings.accessTtlSeconds,
  });
  return ok({ user: toPublicUser(user), tokens });
}

// Phone sign-up after a correct code (D-237): the account is created now, nobody is signed in.
// A phone that already has an account gets the same 204 and a "sign-up attempt" text instead.
export async function finishPhoneSignUp(
  request: DataSourceRequest,
  { store, now }: MockContext,
  phone: string,
) {
  const pending = await takePending(store, phone);
  if (!pending) return noContent();
  await ensureDemoUsers(store);
  if (await findUserByPhone(store, phone)) {
    const attempt = { type: "sign-up-attempt" as const, to: phone };
    await deliver(store, request, { ...attempt, link: null, code: null }, now);
    return noContent();
  }
  await createUser(
    store,
    { ...EMPTY, ...pending, phone, phoneVerified: true },
    now,
  );
  return noContent();
}
