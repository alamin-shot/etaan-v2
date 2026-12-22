import { loadCatalog } from "@/mocks/catalog/load-catalog";
import { buildCart } from "@/mocks/handlers/cart/build-cart";
import { cartOwner } from "@/mocks/handlers/cart/cart-owner";
import { readCartLines } from "@/mocks/handlers/cart/cart-store";
import { buildSession } from "@/mocks/handlers/checkout/build-session";
import {
  openCheckoutOf,
  rememberCheckout,
  saveCheckout,
} from "@/mocks/handlers/checkout/checkout-store";
import { takeHold } from "@/mocks/handlers/checkout/holds";
import { fail, ok } from "@/mocks/helpers/respond";
import { newId } from "@/mocks/helpers/secure-token";
import type { MockHandler } from "@/types/mocks/handler";

// POST /checkout/sessions: the bag as it is now → a checkout that holds its items. Coming back
// from the bag continues the open checkout (the address is kept) with the bag's new contents.
export const startCheckout: MockHandler = async (request, context) => {
  const { store, now } = context;
  const owner = await cartOwner(store, request);
  if (!owner.ok) return owner.response;
  const products = (await loadCatalog(store)).all;
  const saved = await readCartLines(store, owner.key);
  const cart = buildCart(owner.key, saved, products, now);
  if (cart.lines.length === 0) {
    return fail(409, "CART_EMPTY", "Your bag is empty.");
  }
  if (cart.lines.some((line) => line.status !== "ok")) {
    return fail(409, "OUT_OF_STOCK", "Some items can no longer be bought.");
  }
  const open = await openCheckoutOf(store, owner.key);
  const record = {
    address: null,
    verifiedPhone: null,
    holdStart: 0,
    heldUntil: 0,
    ...open,
    id: open?.id ?? newId("co"),
    session: owner.session,
    userId: owner.user?.id ?? null,
    lines: cart.lines.map(({ skuId, qty, unitPrice }) => ({
      skuId,
      qty,
      price: unitPrice.amount,
    })),
    paymentMethod: null,
    orderId: null,
  };
  const call = { context, owner, products, record };
  const held = await takeHold(call);
  if (!held) return fail(409, "OUT_OF_STOCK", "Some items are being bought.");
  await saveCheckout(store, held);
  await rememberCheckout(store, owner.key, held.id);
  return ok(buildSession({ ...call, record: held }));
};
