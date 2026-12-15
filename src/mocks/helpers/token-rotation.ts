import {
  issueTokens,
  isFamilyActive,
  keys,
  REFRESH_TTL_S,
} from "@/mocks/helpers/tokens";
import {
  refreshTokenRecordSchema,
  tokenFamilyRecordSchema,
} from "@/mocks/store/record-schemas";
import type { RefreshOutcome } from "@/types/mocks/auth";
import type { MockStore } from "@/types/mocks/store";

// Same token again within this window = a race, not theft (D-236, pending backend agreement).
const REUSE_GRACE_MS = 10_000;

// Ends one sign-in: every token rotated from it stops working.
export async function revokeFamily(store: MockStore, familyId: string) {
  const parsed = tokenFamilyRecordSchema.safeParse(
    await store.get(keys.family(familyId)),
  );
  if (!parsed.success) return;
  await store.set(
    keys.family(familyId),
    { ...parsed.data, revoked: true },
    REFRESH_TTL_S,
  );
}

// Refresh-token rotation (Part 3 §1): each refresh token works once. Using an already-rotated one
// after the 10 s grace window means it was copied, so the whole sign-in is revoked ("reuse
// detection").
export async function rotateRefreshToken(
  store: MockStore,
  refreshToken: string | undefined,
  accessTtlSeconds: number,
): Promise<RefreshOutcome> {
  if (!refreshToken) return { ok: false, reason: "invalid" };
  const key = keys.refresh(refreshToken);
  const parsed = refreshTokenRecordSchema.safeParse(await store.get(key));
  if (!parsed.success) return { ok: false, reason: "invalid" };
  const record = parsed.data;
  if (record.usedAt !== null) {
    // Two tabs (or a retry) sending the same token within 10 s get the same new pair (D-236).
    if (record.rotatedTo && Date.now() - record.usedAt <= REUSE_GRACE_MS) {
      return { ok: true, tokens: record.rotatedTo, userId: record.userId };
    }
    await revokeFamily(store, record.familyId);
    return { ok: false, reason: "reused" };
  }
  if (record.expiresAt <= Date.now()) return { ok: false, reason: "expired" };
  if (!(await isFamilyActive(store, record.familyId))) {
    return { ok: false, reason: "invalid" };
  }
  const tokens = await issueTokens(store, {
    userId: record.userId,
    familyId: record.familyId,
    remember: record.remember,
    accessTtlSeconds,
  });
  const used = { ...record, usedAt: Date.now(), rotatedTo: tokens };
  await store.set(key, used, REFRESH_TTL_S);
  return { ok: true, tokens, userId: record.userId };
}

// Logout: ends the sign-in a refresh token belongs to. Unknown tokens are ignored (still 204).
export async function revokeByRefreshToken(
  store: MockStore,
  refreshToken: string | undefined,
) {
  if (!refreshToken) return;
  const parsed = refreshTokenRecordSchema.safeParse(
    await store.get(keys.refresh(refreshToken)),
  );
  if (parsed.success) await revokeFamily(store, parsed.data.familyId);
}
