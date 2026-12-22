import { listOrders } from "@/mocks/handlers/orders/order-store";
import { fail, ok } from "@/mocks/helpers/respond";
import { validateInput } from "@/mocks/helpers/validate-input";
import {
  orderTrackingSchema,
  orderTrackRequestSchema,
} from "@/validations/api/orders/tracking-schemas";
import type { MockHandler } from "@/types/mocks/handler";

// POST /orders/track { orderNumber, phone } (L9): a wrong number and a wrong phone get the same
// answer, so nobody learns which order numbers exist.
export const trackOrder: MockHandler = async (request, { store, now }) => {
  const input = validateInput(orderTrackRequestSchema, request.body);
  if (!input.ok) return input.response;
  const { orderNumber, phone } = input.value;
  const order = (await listOrders(store, now)).find(
    (item) => item.number === orderNumber && item.address.phone === phone,
  );
  return order
    ? ok(orderTrackingSchema.parse(order))
    : fail(404, "NOT_FOUND", "Not found.");
};
