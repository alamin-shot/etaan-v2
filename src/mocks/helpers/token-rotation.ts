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
// means it was copied, so the whole sign-in is revoked ("reuse detection").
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
    await revokeFamily(store, record.familyId);
    return { ok: false, reason: "reused" };
  }
  if (record.expiresAt <= Date.now()) return { ok: false, reason: "expired" };
  if (!(await isFamilyActive(store, record.familyId))) {
    return { ok: false, reason: "invalid" };
  }
  await store.set(key, { ...record, usedAt: Date.now() }, REFRESH_TTL_S);
  const tokens = await issueTokens(store, {
    userId: record.userId,
    familyId: record.familyId,
    remember: record.remember,
    accessTtlSeconds,
  });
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
