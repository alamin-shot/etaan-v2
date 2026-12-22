import { toAdminOrder } from "@/mocks/admin/orders/order-rows";
import {
  orderInTurn,
  putOrder,
  readOrder,
} from "@/mocks/handlers/orders/order-store";
import { fail, ok } from "@/mocks/helpers/respond";
import type { MockOrder, MockOrderChange } from "@/types/mocks/checkout";
import type { MockContext } from "@/types/mocks/handler";

// One staff change of one order: it must exist and still be the version the page showed; then
// `change` decides. Answers with the saved order.
export const changeOrder = (
  { store, now, params }: MockContext,
  version: number | null,
  change: (order: MockOrder) => Promise<MockOrderChange>,
) =>
  orderInTurn(async () => {
    const order = await readOrder(store, params.id ?? "", now);
    if (!order) return fail(404, "NOT_FOUND", "This order does not exist.");
    if (version !== null && version !== order.version) {
      return fail(409, "VERSION_CONFLICT", "This order changed meanwhile.");
    }
    const result = await change(order);
    if (!result.ok) return result.response;
    // No version asked (a note): the version stays, so open pages can still save.
    const step = version === null ? 0 : 1;
    const saved = { ...result.order, version: order.version + step };
    await putOrder(store, saved);
    return ok(toAdminOrder(saved));
  });
