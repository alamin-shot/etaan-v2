import { ok } from "@/mocks/helpers/respond";
import { signIn } from "@/mocks/helpers/user-sessions";
import {
  createUser,
  ensureDemoUsers,
  findUserByEmail,
  findUserByPhone,
  saveUser,
  toPublicUser,
} from "@/mocks/helpers/users";
import type { OtpChannel } from "@/types/api/auth";
import type { MockContext } from "@/types/mocks/handler";

// Sign-in after a correct code (D-240). A known phone/email signs in and is marked verified; an
// unknown one becomes a new account without a name (completed later in /account).
export async function finishLogin(
  { store, settings, now }: MockContext,
  channel: OtpChannel,
  address: string,
  remember: boolean,
) {
  await ensureDemoUsers(store);
  const sms = channel === "sms";
  const found = sms
    ? await findUserByPhone(store, address)
    : await findUserByEmail(store, address);
  const verified = sms ? { phoneVerified: true } : { emailVerified: true };
  const user = found
    ? { ...found, ...verified }
    : await createUser(
        store,
        {
          firstName: "",
          lastName: "",
          email: sms ? null : address,
          phone: sms ? address : null,
          emailVerified: !sms,
          phoneVerified: sms,
          providers: [],
        },
        now,
      );
  if (found) await saveUser(store, user);
  const tokens = await signIn(store, {
    userId: user.id,
    remember,
    accessTtlSeconds: settings.accessTtlSeconds,
  });
  return ok({ user: toPublicUser(user), isNew: !found, tokens });
}
