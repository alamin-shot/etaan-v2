import { z } from "zod";

import { demoOrders } from "@/mocks/admin/orders/demo-orders";
import { createQueue } from "@/mocks/helpers/create-queue";
import { adminOrderSchema } from "@/validations/api/admin/order-schemas";
import type { MockOrder } from "@/types/mocks/checkout";
import type { MockStore } from "@/types/mocks/store";

const recordSchema: z.ZodType<MockOrder> = adminOrderSchema
  .omit({ guest: true })
  .extend({ session: z.string(), userId: z.string().nullable() });
const INDEX = "orders-index/all";
const indexSchema = z.array(z.string());
const key = (id: string) => `orders/${id}`;

// Every change of an order runs in here, one at a time, so two never overwrite each other.
export const orderInTurn = createQueue();

async function readSaved(store: MockStore, id: string) {
  const parsed = recordSchema.safeParse(await store.get(key(id)));
  return parsed.success ? parsed.data : null;
}

async function readIndex(store: MockStore) {
  const parsed = indexSchema.safeParse(await store.get(INDEX));
  return parsed.success ? parsed.data : [];
}

// A saved order, else the demo order with this id (a demo order is saved with its first change).
export const readOrder = async (store: MockStore, id: string, now: Date) =>
  (await readSaved(store, id)) ??
  demoOrders(now).find((order) => order.id === id) ??
  null;

// Saves an order as it is given; only inside orderInTurn.
export async function putOrder(store: MockStore, order: MockOrder) {
  const ids = await readIndex(store);
  await store.set(key(order.id), order);
  if (!ids.includes(order.id)) await store.set(INDEX, [order.id, ...ids]);
}

export const addOrder = (store: MockStore, order: MockOrder) =>
  orderInTurn(() => putOrder(store, order));

// Every order, newest first: the saved ones and the demo orders nobody has changed.
export async function listOrders(store: MockStore, now: Date) {
  const ids = await readIndex(store);
  const read = await Promise.all(ids.map((id) => readSaved(store, id)));
  const saved = read.filter((order) => order !== null);
  const changed = new Set(saved.map((order) => order.id));
  return [
    ...saved,
    ...demoOrders(now).filter((order) => !changed.has(order.id)),
  ].sort((a, b) => b.placedAt.localeCompare(a.placedAt));
}
