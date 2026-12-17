import { ADMIN_SESSION_MAX_HOURS } from "@/constants/admin/session";
import { staffSessionSchema } from "@/mocks/admin/staff/schemas";
import { newId } from "@/mocks/helpers/secure-token";
import { createFamily, issueTokens, keys } from "@/mocks/helpers/tokens";
import { revokeFamily } from "@/mocks/helpers/token-rotation";
import { refreshTokenRecordSchema } from "@/mocks/store/record-schemas";
import type { IssuedTokens } from "@/types/mocks/auth";
import type { MockStore } from "@/types/mocks/store";

// Staff sign-ins reuse the customer token helpers, plus an 8 h absolute cap from the first
// sign-in (D-162): refreshes never extend it, and the refresh token's end says so.
const MAX_MS = ADMIN_SESSION_MAX_HOURS * 60 * 60 * 1000;
const sessionKey = (familyId: string) => `admin/session/${familyId}`;

const capped = (tokens: IssuedTokens, startedAt: number): IssuedTokens => ({
  ...tokens,
  refreshExpiresAt: Math.min(tokens.refreshExpiresAt, startedAt + MAX_MS),
});

export async function startStaffSession(
  store: MockStore,
  staffId: string,
  accessTtlSeconds: number,
) {
  const familyId = await createFamily(store, staffId, newId("fam"));
  const startedAt = Date.now();
  await store.set(sessionKey(familyId), { staffId, startedAt }, MAX_MS / 1000);
  const tokens = await issueTokens(store, {
    userId: staffId,
    familyId,
    remember: false,
    accessTtlSeconds,
  });
  return capped(tokens, startedAt);
}

// The sign-in a staff refresh token belongs to, or null when it is unknown, not a staff
// sign-in, or past the 8 h cap (then it is revoked).
export async function liveStaffSession(store: MockStore, refreshToken: string) {
  const token = refreshTokenRecordSchema.safeParse(
    await store.get(keys.refresh(refreshToken)),
  );
  if (!token.success) return null;
  const session = staffSessionSchema.safeParse(
    await store.get(sessionKey(token.data.familyId)),
  );
  if (!session.success) return null;
  if (Date.now() - session.data.startedAt >= MAX_MS) {
    await revokeFamily(store, token.data.familyId);
    return null;
  }
  return session.data;
}

export { capped as capStaffTokens };
