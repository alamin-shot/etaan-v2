import { createFamily, issueTokens } from "@/mocks/helpers/tokens";
import type { MockStore } from "@/types/mocks/store";

// A new sign-in ("family") for the user and its first token pair.
export async function signIn(
  store: MockStore,
  input: { userId: string; remember: boolean; accessTtlSeconds: number },
) {
  const familyId = await createFamily(store, input.userId);
  return issueTokens(store, { ...input, familyId });
}
