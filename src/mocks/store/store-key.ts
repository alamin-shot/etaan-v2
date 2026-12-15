// Keys are "/"-separated segments of letters, digits, "_" and "-" (e.g. "users/u_1"), so a key can
// never point outside the store folder or collide with another domain.
const SEGMENT = /^[A-Za-z0-9_-]{1,128}$/;

export function assertStoreKey(key: string): string[] {
  const segments = key.split("/");
  if (segments.length === 0 || !segments.every((s) => SEGMENT.test(s))) {
    throw new Error(`Invalid mock store key: ${key}`);
  }
  return segments;
}

// Upper bound for every entry: a mock session never outlives 7 days (D-226).
export const MAX_TTL_SECONDS = 7 * 24 * 60 * 60;

export function clampTtl(ttlSeconds?: number): number {
  if (ttlSeconds === undefined) return MAX_TTL_SECONDS;
  return Math.max(1, Math.min(Math.ceil(ttlSeconds), MAX_TTL_SECONDS));
}
