import { revokeFamily } from "@/mocks/helpers/token-rotation";
import {
  createFamily,
  issueTokens,
  REFRESH_TTL_S,
} from "@/mocks/helpers/tokens";
import { familyListSchema } from "@/mocks/store/flow-schemas";
import type { MockStore } from "@/types/mocks/store";

// Every sign-in ("family") of a user, so a password reset can end them all (Part 3 §2).
const key = (userId: string) => `auth/user-families/${userId}`;

async function families(store: MockStore, userId: string) {
  const parsed = familyListSchema.safeParse(await store.get(key(userId)));
  return parsed.success ? parsed.data : [];
}

// A new sign-in for the user: tokens plus an entry in the user's sign-in list.
export async function signIn(
  store: MockStore,
  input: { userId: string; remember: boolean; accessTtlSeconds: number },
) {
  const familyId = await createFamily(store, input.userId);
  const list = [familyId, ...(await families(store, input.userId))];
  await store.set(key(input.userId), list.slice(0, 50), REFRESH_TTL_S);
  return issueTokens(store, { ...input, familyId });
}

export async function revokeAllSessions(store: MockStore, userId: string) {
  for (const familyId of await families(store, userId)) {
    await revokeFamily(store, familyId);
  }
  await store.del(key(userId));
}
