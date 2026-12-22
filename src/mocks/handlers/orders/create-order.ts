import { randomInt } from "node:crypto";

import { updateStock } from "@/mocks/catalog/save-catalog";
import { readCartLines, saveCartLines } from "@/mocks/handlers/cart/cart-store";
import { money } from "@/mocks/handlers/cart/cart-line";
import { findSku } from "@/mocks/handlers/cart/find-sku";
import {
  breakdownOf,
  deliveryOf,
  orderLines,
} from "@/mocks/handlers/checkout/build-session";
import { countOrder } from "@/mocks/handlers/orders/daily-limit";
import { addOrder } from "@/mocks/handlers/orders/order-store";
import { newId } from "@/mocks/helpers/secure-token";
import type { MockCheckoutCall } from "@/types/mocks/checkout";

// "ET-" + 8 random digits, so nobody can count the shop's orders (plan 22 §4.4).
const orderNumber = () =>
  `ET-${String(randomInt(0, 100_000_000)).padStart(8, "0")}`;

// Uses up the held stock (each SKU's own number, as the admin sees it).
const takeStock = ({ record, products, context }: MockCheckoutCall) =>
  updateStock(context.store, (saved) => {
    const next = { ...saved };
    for (const { skuId, qty } of record.lines) {
      const stock = next[skuId] ?? findSku(products, skuId, context.now)?.stock;
      next[skuId] = Math.max(0, (stock ?? 0) - qty);
    }
    return next;
  });

// Creates the order of a checked checkout: stock down, ordered items out of the bag, limits
// counted. Null only if the address or delivery is missing (checked before).
export async function createOrder(call: MockCheckoutCall) {
  const { record, owner, context } = call;
  const { store, now } = context;
  const { address, paymentMethod } = record;
  const delivery = deliveryOf(call);
  const totals = breakdownOf(call);
  if (!address || !delivery || !paymentMethod) return null;
  const order = {
    id: newId("ord"),
    number: orderNumber(),
    placedAt: now.toISOString(),
    status: { delivery: "placed" as const, money: "due" as const },
    timeline: [{ status: "placed" as const, at: now.toISOString() }],
    courier: null,
    paymentMethod,
    lines: orderLines(call),
    address,
    delivery,
    pricing: {
      subtotal: money(totals.subtotal),
      delivery: money(totals.delivery ?? 0),
      total: money(totals.total),
    },
    version: 1,
    cancelReason: null,
    notes: [],
    session: record.session,
    userId: record.userId,
  };
  await takeStock(call);
  await addOrder(store, order);
  await countOrder(store, address.phone, now);
  if (record.userId) await countOrder(store, record.userId, now);
  const ordered = new Set(record.lines.map((line) => line.skuId));
  const bag = await readCartLines(store, owner.key);
  const left = bag.filter((line) => !ordered.has(line.skuId));
  await saveCartLines(store, owner.key, left);
  return order;
}
