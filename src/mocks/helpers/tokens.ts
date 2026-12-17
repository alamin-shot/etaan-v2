import { newId, newToken, tokenDigest } from "@/mocks/helpers/secure-token";
import {
  accessTokenRecordSchema,
  tokenFamilyRecordSchema,
} from "@/mocks/store/record-schemas";
import type { IssuedTokens, TokenFamilyRecord } from "@/types/mocks/auth";
import type { MockStore } from "@/types/mocks/store";

// Refresh tokens live 30 days (D-088); the mock store caps every entry at 7 days (D-226).
export const REFRESH_TTL_S = 30 * 24 * 60 * 60;

export const keys = {
  access: (token: string) => `auth/access/${tokenDigest(token)}`,
  refresh: (token: string) => `auth/refresh/${tokenDigest(token)}`,
  family: (familyId: string) => `auth/family/${familyId}`,
};

// A new sign-in ("family"): every token rotated from it shares the id (revoked together).
export async function createFamily(
  store: MockStore,
  userId: string,
  familyId = newId("fam"),
) {
  const family: TokenFamilyRecord = { userId, revoked: false };
  await store.set(keys.family(familyId), family, REFRESH_TTL_S);
  return familyId;
}

// Session times use the real clock, not MOCK_NOW: MOCK_NOW is for shop logic (flash sales), and
// a moved clock must not log everyone out.
export async function issueTokens(
  store: MockStore,
  input: {
    userId: string;
    familyId?: string;
    remember: boolean;
    accessTtlSeconds: number;
  },
): Promise<IssuedTokens> {
  const now = Date.now();
  const familyId = input.familyId ?? newId("fam");
  const tokens: IssuedTokens = {
    accessToken: newToken(),
    refreshToken: newToken(),
    accessExpiresAt: now + input.accessTtlSeconds * 1000,
    refreshExpiresAt: now + REFRESH_TTL_S * 1000,
    remember: input.remember,
  };
  if (!input.familyId) await createFamily(store, input.userId, familyId);
  await store.set(
    keys.access(tokens.accessToken),
    { userId: input.userId, familyId, expiresAt: tokens.accessExpiresAt },
    input.accessTtlSeconds,
  );
  await store.set(
    keys.refresh(tokens.refreshToken),
    {
      userId: input.userId,
      familyId,
      expiresAt: tokens.refreshExpiresAt,
      remember: input.remember,
      usedAt: null,
      rotatedTo: null,
    },
    REFRESH_TTL_S,
  );
  return tokens;
}

export async function isFamilyActive(store: MockStore, familyId: string) {
  const parsed = tokenFamilyRecordSchema.safeParse(
    await store.get(keys.family(familyId)),
  );
  return parsed.success && !parsed.data.revoked;
}

// The user behind an access token, or why there is none: missing/unknown, expired (the client
// then refreshes, §12), or its sign-in was revoked.
export async function verifyAccessToken(
  store: MockStore,
  token: string | undefined,
): Promise<
  | { ok: true; userId: string; expiresAt: number }
  | { ok: false; reason: "missing" | "expired" }
> {
  if (!token) return { ok: false, reason: "missing" };
  const parsed = accessTokenRecordSchema.safeParse(
    await store.get(keys.access(token)),
  );
  if (!parsed.success) return { ok: false, reason: "expired" };
  const record = parsed.data;
  if (record.expiresAt <= Date.now()) return { ok: false, reason: "expired" };
  if (!(await isFamilyActive(store, record.familyId))) {
    return { ok: false, reason: "missing" };
  }
  return { ok: true, userId: record.userId, expiresAt: record.expiresAt };
}
