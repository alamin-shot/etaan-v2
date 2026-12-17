import { newToken, tokenDigest } from "@/mocks/helpers/secure-token";
import { linkRecordSchema } from "@/mocks/store/flow-schemas";
import type { LinkPurpose } from "@/types/mocks/auth-flows";
import type { MockStore } from "@/types/mocks/store";

// Email links: verify lives a day, reset an hour; each works once. Stored by digest only.
const TTL_S: Record<LinkPurpose, number> = {
  "verify-email": 24 * 60 * 60,
  "reset-password": 60 * 60,
};
const PAGE: Record<LinkPurpose, string> = {
  "verify-email": "/verify-email",
  "reset-password": "/reset-password",
};
const key = (purpose: LinkPurpose, token: string) =>
  `auth/link/${purpose}/${tokenDigest(token)}`;

// A new link for the user; returns the page path with the token, as the email would contain.
export async function createLink(
  store: MockStore,
  purpose: LinkPurpose,
  userId: string,
) {
  const token = newToken();
  await store.set(key(purpose, token), { userId }, TTL_S[purpose]);
  return `${PAGE[purpose]}?token=${token}`;
}

// The user id if the link is valid; the link is used up either way.
export async function consumeLink(
  store: MockStore,
  purpose: LinkPurpose,
  token: string,
) {
  const parsed = linkRecordSchema.safeParse(
    await store.get(key(purpose, token)),
  );
  if (!parsed.success) return null;
  await store.del(key(purpose, token));
  return parsed.data.userId;
}
