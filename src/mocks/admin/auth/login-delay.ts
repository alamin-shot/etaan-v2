import { failureSchema } from "@/mocks/admin/staff/schemas";
import { tokenDigest } from "@/mocks/helpers/secure-token";
import type { MockStore } from "@/types/mocks/store";

// D-121: after failed sign-ins the next answer waits 0, 0, 1, 2, 4, 8 s (cap 8 s), counted per
// account + IP for 15 minutes. Part of the backend contract; the mock does the same.
const DELAYS_S = [0, 0, 1, 2, 4, 8];
const WINDOW_S = 15 * 60;

const key = (email: string, ip: string) =>
  `admin/fails/${tokenDigest(`${email.trim().toLowerCase()}|${ip}`)}`;

export async function failureCount(
  store: MockStore,
  email: string,
  ip: string,
) {
  const parsed = failureSchema.safeParse(await store.get(key(email, ip)));
  return parsed.success ? parsed.data.count : 0;
}

export function delayFor(failures: number) {
  return (DELAYS_S[Math.min(failures, DELAYS_S.length - 1)] ?? 0) * 1000;
}

export async function recordFailure(
  store: MockStore,
  email: string,
  ip: string,
) {
  const count = (await failureCount(store, email, ip)) + 1;
  await store.set(key(email, ip), { count }, WINDOW_S);
}

export const clearFailures = (store: MockStore, email: string, ip: string) =>
  store.del(key(email, ip));

export const wait = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));
