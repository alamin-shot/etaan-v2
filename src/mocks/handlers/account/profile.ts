import { bearerUser } from "@/mocks/helpers/bearer-user";
import { ok } from "@/mocks/helpers/respond";
import { saveUser, toPublicUser } from "@/mocks/helpers/users";
import { validateInput } from "@/mocks/helpers/validate-input";
import { profileUpdateSchema } from "@/validations/api/account/profile-schemas";
import type { MockHandler } from "@/types/mocks/handler";

// PATCH /account/profile { firstName, lastName } → { user } (D-247), trimmed by the schema.
export const updateProfile: MockHandler = async (request, { store }) => {
  const signedIn = await bearerUser(store, request);
  if (!signedIn.ok) return signedIn.response;
  const input = validateInput(profileUpdateSchema, request.body);
  if (!input.ok) return input.response;
  const user = { ...signedIn.user, ...input.value };
  await saveUser(store, user);
  return ok({ user: toPublicUser(user) });
};
