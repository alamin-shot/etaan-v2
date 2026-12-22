import { z } from "zod";

import { PAYMENT_METHODS } from "@/constants/checkout/checkout";
import { addressSchema } from "@/validations/api/checkout/address-schema";
import type { MockCheckout } from "@/types/mocks/checkout";
import type { MockStore } from "@/types/mocks/store";

const recordSchema: z.ZodType<MockCheckout> = z.object({
  id: z.string(),
  session: z.string(),
  userId: z.string().nullable(),
  lines: z.array(z.object({ skuId: z.string(), qty: z.int(), price: z.int() })),
  address: addressSchema.nullable(),
  paymentMethod: z.enum(PAYMENT_METHODS).nullable(),
  verifiedPhone: z.string().nullable(),
  holdStart: z.number(),
  heldUntil: z.number(),
  orderId: z.string().nullable(),
});
const key = (id: string) => `checkout/${id}`;
const byBagKey = (owner: string) => `checkout/bag/${owner}`;
const TTL_SECONDS = 24 * 60 * 60;

export async function readCheckout(store: MockStore, id: string) {
  const parsed = recordSchema.safeParse(await store.get(key(id)));
  return parsed.success ? parsed.data : null;
}

export const saveCheckout = (store: MockStore, record: MockCheckout) =>
  store.set(key(record.id), record, TTL_SECONDS);

// The open checkout of a bag, if any: one bag never holds items twice (D-118).
export async function openCheckoutOf(store: MockStore, owner: string) {
  const id = z.string().safeParse(await store.get(byBagKey(owner)));
  const record = id.success ? await readCheckout(store, id.data) : null;
  return record && record.orderId === null ? record : null;
}

export const rememberCheckout = (store: MockStore, owner: string, id: string) =>
  store.set(byBagKey(owner), id, TTL_SECONDS);
