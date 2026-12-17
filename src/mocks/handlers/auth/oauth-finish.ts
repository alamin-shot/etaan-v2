import { ok, fail } from "@/mocks/helpers/respond";
import { signIn } from "@/mocks/helpers/user-sessions";
import {
  createUser,
  ensureDemoUsers,
  findUserByEmail,
  saveUser,
  toPublicUser,
} from "@/mocks/helpers/users";
import type { MockContext } from "@/types/mocks/handler";
import type { MockOauthCode } from "@/types/mocks/oauth";

// The person the demo provider "is" (mock data): Google's verified email is the demo account, so
// it links; Facebook's is new, so it creates an account the first time.
const VERIFIED_EMAIL = {
  google: "demo@example.com",
  facebook: "facebook-demo@example.com",
} as const;

// D-243: verified email → that account (+ this provider) or a new one; unverified or no email →
// refused. Phone-only accounts have no email, so they are never matched.
export async function finishOauth(
  { store, settings, now }: MockContext,
  { provider, choice }: MockOauthCode,
) {
  if (choice === "unverified") {
    return fail(
      422,
      "OAUTH_EMAIL_UNVERIFIED",
      "The provider email is not verified.",
    );
  }
  if (choice === "no-email") {
    return fail(422, "OAUTH_NO_EMAIL", "The provider account has no email.");
  }
  await ensureDemoUsers(store);
  const email = VERIFIED_EMAIL[provider];
  const found = await findUserByEmail(store, email);
  const user = found
    ? { ...found, providers: [...new Set([...found.providers, provider])] }
    : await createUser(
        store,
        {
          firstName: "",
          lastName: "",
          email,
          phone: null,
          emailVerified: true,
          phoneVerified: false,
          providers: [provider],
        },
        now,
      );
  if (found) await saveUser(store, user);
  const tokens = await signIn(store, {
    userId: user.id,
    remember: true,
    accessTtlSeconds: settings.accessTtlSeconds,
  });
  return ok({ user: toPublicUser(user), isNew: !found, tokens });
}
