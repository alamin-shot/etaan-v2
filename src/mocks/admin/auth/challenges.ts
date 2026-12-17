import { ADMIN_CHALLENGE_TTL_S } from "@/constants/admin/session";
import { staffChallengeSchema } from "@/mocks/admin/staff/schemas";
import { newToken, tokenDigest } from "@/mocks/helpers/secure-token";
import type { MockStore } from "@/types/mocks/store";

// 2FA challenges (plan 16 §3): 5 minutes, at most 5 code tries, then the sign-in starts again.
export const MAX_CODE_TRIES = 5;

const key = (challengeId: string) =>
  `admin/challenge/${tokenDigest(challengeId)}`;

export async function createChallenge(store: MockStore, staffId: string) {
  const challengeId = newToken();
  await store.set(
    key(challengeId),
    { staffId, tries: 0 },
    ADMIN_CHALLENGE_TTL_S,
  );
  return { challengeId, expiresAt: Date.now() + ADMIN_CHALLENGE_TTL_S * 1000 };
}

export async function readChallenge(store: MockStore, challengeId: string) {
  const parsed = staffChallengeSchema.safeParse(
    await store.get(key(challengeId)),
  );
  return parsed.success ? parsed.data : null;
}

// One wrong code: the count goes up; the 5th wrong code ends the challenge. True = ended.
export async function failChallenge(store: MockStore, challengeId: string) {
  const record = await readChallenge(store, challengeId);
  if (!record) return true;
  const tries = record.tries + 1;
  if (tries >= MAX_CODE_TRIES) {
    await store.del(key(challengeId));
    return true;
  }
  await store.set(
    key(challengeId),
    { ...record, tries },
    ADMIN_CHALLENGE_TTL_S,
  );
  return false;
}

export const endChallenge = (store: MockStore, challengeId: string) =>
  store.del(key(challengeId));
