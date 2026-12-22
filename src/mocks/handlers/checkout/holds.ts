import { z } from "zod";

import { ORDER_RULES } from "@/config/business/orders";
import { findSku } from "@/mocks/handlers/cart/find-sku";
import { createQueue } from "@/mocks/helpers/create-queue";
import type { MockCheckoutCall, MockHolds } from "@/types/mocks/checkout";
import type { MockStore } from "@/types/mocks/store";

const KEY = "checkout-holds/all";
const MINUTE = 60_000;
const holdsSchema: z.ZodType<MockHolds> = z.record(
  z.string(),
  z.object({
    until: z.number(),
    lines: z.array(z.object({ skuId: z.string(), qty: z.int() })),
  }),
);
const inTurn = createQueue();

async function readHolds(store: MockStore, now: number) {
  const parsed = holdsSchema.safeParse(await store.get(KEY));
  const all = Object.entries(parsed.success ? parsed.data : {});
  return Object.fromEntries(all.filter(([, hold]) => hold.until > now));
}

const heldByOthers = (holds: MockHolds, own: string, skuId: string) =>
  Object.entries(holds)
    .filter(([id]) => id !== own)
    .flatMap(([, hold]) => hold.lines)
    .filter((line) => line.skuId === skuId)
    .reduce((sum, line) => sum + line.qty, 0);

// Q3 (D-282): a guest gets 5 minutes, started again after each finished screen, 15 at most; a
// signed-in customer gets 15. A hold that ran out starts anew if the items are still there.
function holdTimes({ record, owner }: MockCheckoutCall, now: number) {
  const { guestHoldMinutes, maxHoldMinutes } = ORDER_RULES;
  const start = record.heldUntil > now ? record.holdStart : now;
  const max = start + maxHoldMinutes * MINUTE;
  const until = owner.user
    ? max
    : Math.min(now + guestHoldMinutes * MINUTE, max);
  return { holdStart: start, heldUntil: until };
}

// Holds the checkout's items, or renews the hold. Null when some are no longer free to buy.
export const takeHold = (call: MockCheckoutCall) =>
  inTurn(async () => {
    const { store, now } = call.context;
    const holds = await readHolds(store, now.getTime());
    const { id, lines } = call.record;
    const free = lines.every((line) => {
      const sku = findSku(call.products, line.skuId, now);
      if (!sku || line.qty > sku.maxQty) return false;
      return sku.stock - heldByOthers(holds, id, line.skuId) >= line.qty;
    });
    if (!free) return null;
    const times = holdTimes(call, now.getTime());
    const held = lines.map(({ skuId, qty }) => ({ skuId, qty }));
    const hold = { until: times.heldUntil, lines: held };
    await store.set(KEY, { ...holds, [id]: hold });
    return { ...call.record, ...times };
  });

export const releaseHold = (store: MockStore, id: string, now: Date) =>
  inTurn(async () => {
    const holds = Object.entries(await readHolds(store, now.getTime()));
    const rest = holds.filter(([key]) => key !== id);
    await store.set(KEY, Object.fromEntries(rest));
  });
