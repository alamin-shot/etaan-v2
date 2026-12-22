import { z } from "zod";

import { hashKey } from "@/lib/security/hash-key";
import type { MockStore } from "@/types/mocks/store";

const DAY_MS = 24 * 60 * 60 * 1_000;
const timesSchema = z.array(z.number());

// Orders of one phone or account in the last 24 hours (D-282 Q4). Keys are hashed: no phone number
// in a key.
const keyOf = async (identity: string) =>
  `orders-day/${await hashKey(identity)}`;

async function recent(store: MockStore, identity: string, now: Date) {
  const parsed = timesSchema.safeParse(await store.get(await keyOf(identity)));
  const times = parsed.success ? parsed.data : [];
  return times.filter((time) => time > now.getTime() - DAY_MS);
}

export const reachedDailyLimit = async (
  store: MockStore,
  identity: string,
  max: number,
  now: Date,
) => (await recent(store, identity, now)).length >= max;

export async function countOrder(
  store: MockStore,
  identity: string,
  now: Date,
) {
  const times = await recent(store, identity, now);
  await store.set(await keyOf(identity), [...times, now.getTime()]);
}
