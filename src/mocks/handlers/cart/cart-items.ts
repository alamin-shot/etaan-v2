import { CART_LIMITS } from "@/constants/cart/cart";
import { loadCatalog } from "@/mocks/catalog/load-catalog";
import { answerCart } from "@/mocks/handlers/cart/cart-handlers";
import { cartOwner } from "@/mocks/handlers/cart/cart-owner";
import { readCartLines, saveCartLines } from "@/mocks/handlers/cart/cart-store";
import { findSku } from "@/mocks/handlers/cart/find-sku";
import { fail, ok } from "@/mocks/helpers/respond";
import { validateInput } from "@/mocks/helpers/validate-input";
import {
  cartAddSchema,
  cartQtySchema,
} from "@/validations/api/cart/cart-schemas";
import type { MockHandler } from "@/types/mocks/handler";

const notFound = () => fail(404, "NOT_FOUND", "Not found.");
const tooMany = (maxQty: number) =>
  maxQty === 0
    ? fail(409, "OUT_OF_STOCK", "That size has just sold out.")
    : fail(409, "QTY_LIMIT", `You can add up to ${maxQty} of this item.`);

// POST /cart/items: adds to the line of that SKU; never above its limit or stock (D-280).
export const addCartItem: MockHandler = async (request, context) => {
  const { store, now } = context;
  const owner = await cartOwner(store, request);
  if (!owner.ok) return owner.response;
  const input = validateInput(cartAddSchema, request.body);
  if (!input.ok) return input.response;
  const { skuId, qty } = input.value;
  const sku = findSku((await loadCatalog(store)).products, skuId, now);
  if (!sku) return notFound();
  const lines = await readCartLines(store, owner.key);
  const current = lines.find((line) => line.skuId === skuId)?.qty ?? 0;
  if (current + qty > sku.maxQty) return tooMany(sku.maxQty);
  if (!current && lines.length >= CART_LIMITS.lines) {
    return fail(409, "CART_FULL", "Your bag is full.");
  }
  const line = { skuId, qty: current + qty, price: sku.price };
  await saveCartLines(
    store,
    owner.key,
    current
      ? lines.map((item) => (item.skuId === skuId ? line : item))
      : [...lines, line],
  );
  return ok(await answerCart(owner, context));
};

// PATCH /cart/items/{lineId} { qty }: also accepts the price shown now (clears "price changed").
export const updateCartItem: MockHandler = async (request, context) => {
  const { store, now, params } = context;
  const owner = await cartOwner(store, request);
  if (!owner.ok) return owner.response;
  const input = validateInput(cartQtySchema, request.body);
  if (!input.ok) return input.response;
  const lines = await readCartLines(store, owner.key);
  const skuId = params.lineId ?? "";
  if (!lines.some((line) => line.skuId === skuId)) return notFound();
  const sku = findSku((await loadCatalog(store)).products, skuId, now);
  if (!sku) return notFound();
  const { qty } = input.value;
  if (qty > sku.maxQty) return tooMany(sku.maxQty);
  await saveCartLines(
    store,
    owner.key,
    lines.map((line) =>
      line.skuId === skuId ? { skuId, qty, price: sku.price } : line,
    ),
  );
  return ok(await answerCart(owner, context));
};

// DELETE /cart/items/{lineId}: works for sold-out and unpublished lines too.
export const removeCartItem: MockHandler = async (request, context) => {
  const { store, params } = context;
  const owner = await cartOwner(store, request);
  if (!owner.ok) return owner.response;
  const lines = await readCartLines(store, owner.key);
  const next = lines.filter((line) => line.skuId !== params.lineId);
  if (next.length === lines.length) return notFound();
  await saveCartLines(store, owner.key, next);
  return ok(await answerCart(owner, context));
};
