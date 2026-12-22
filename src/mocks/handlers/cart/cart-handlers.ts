import { loadCatalog } from "@/mocks/catalog/load-catalog";
import { buildCart } from "@/mocks/handlers/cart/build-cart";
import { cartOwner } from "@/mocks/handlers/cart/cart-owner";
import { readCartLines, saveCartLines } from "@/mocks/handlers/cart/cart-store";
import { fail, ok } from "@/mocks/helpers/respond";
import type { MockCartOwner } from "@/types/mocks/cart";
import type { MockContext, MockHandler } from "@/types/mocks/handler";

// The whole bag as it is now: the answer of every cart call.
export async function answerCart(
  owner: MockCartOwner,
  { store, now }: MockContext,
) {
  const lines = await readCartLines(store, owner.key);
  return buildCart(owner.key, lines, (await loadCatalog(store)).all, now);
}

// GET /cart and GET /cart/count (L5).
export const getCart: MockHandler = async (request, context) => {
  const owner = await cartOwner(context.store, request);
  return owner.ok ? ok(await answerCart(owner, context)) : owner.response;
};

export const getCartCount: MockHandler = async (request, context) => {
  const owner = await cartOwner(context.store, request);
  if (!owner.ok) return owner.response;
  const cart = await answerCart(owner, context);
  return ok({ count: cart.lines.reduce((sum, line) => sum + line.qty, 0) });
};

// POST /cart/merge (D-076): after sign-in the device's bag joins the customer's. The wanted
// quantities are added up; what is above stock or the limit comes back as QTY_REDUCED, and stays
// marked until that line is changed. The device's bag is then empty, so a repeat adds nothing.
export const mergeCart: MockHandler = async (request, context) => {
  const { store } = context;
  const owner = await cartOwner(store, request);
  if (!owner.ok) return owner.response;
  if (!owner.user) return fail(401, "UNAUTHENTICATED", "Not signed in.");
  const guest = owner.session ? await readCartLines(store, owner.session) : [];
  if (guest.length > 0) {
    const own = await readCartLines(store, owner.key);
    const merged = own.map((line) => {
      const extra = guest.find((item) => item.skuId === line.skuId);
      return extra ? { ...line, qty: line.qty + extra.qty } : line;
    });
    const added = guest.filter(
      (item) => !own.some((line) => line.skuId === item.skuId),
    );
    await saveCartLines(store, owner.key, [...merged, ...added]);
    await saveCartLines(store, owner.session, []);
  }
  return ok(await answerCart(owner, context));
};
