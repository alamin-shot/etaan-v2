import { cartOwner } from "@/mocks/handlers/cart/cart-owner";
import { readOrder } from "@/mocks/handlers/orders/order-store";
import { fail, ok } from "@/mocks/helpers/respond";
import { orderSchema } from "@/validations/api/orders/order-schemas";
import type { MockHandler } from "@/types/mocks/handler";

// GET /orders/{id}: only for the device that ordered (its httpOnly bag cookie) or the signed-in
// owner. Anyone else gets the same 404 as for an unknown order.
export const getOrder: MockHandler = async (
  request,
  { store, now, params },
) => {
  const owner = await cartOwner(store, request);
  if (!owner.ok) return owner.response;
  const order = await readOrder(store, params.id ?? "", now);
  if (!order) return fail(404, "NOT_FOUND", "Not found.");
  const { session, userId } = order;
  const mine =
    (owner.session !== "" && session === owner.session) ||
    (owner.user !== null && userId === owner.user.id);
  return mine
    ? ok(orderSchema.parse(order))
    : fail(404, "NOT_FOUND", "Not found.");
};
