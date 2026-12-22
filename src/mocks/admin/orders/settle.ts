import { settleMoney } from "@/lib/orders/order-transitions";
import { requireStaffPermission } from "@/mocks/admin/auth/bearer-staff";
import { auditOrder } from "@/mocks/admin/orders/audit-order";
import {
  orderInTurn,
  putOrder,
  readOrder,
} from "@/mocks/handlers/orders/order-store";
import { ok } from "@/mocks/helpers/respond";
import { validateInput } from "@/mocks/helpers/validate-input";
import { orderSettleSchema } from "@/validations/api/admin/order-change-schemas";
import type { MockHandler } from "@/types/mocks/handler";

// POST /admin/orders/settle { ids } (plan 22 §4.8): the courier has paid the shop. orders.settle.
// Orders whose cash was not collected yet are left as they are.
export const settleOrders: MockHandler = async (request, { store, now }) => {
  const auth = await requireStaffPermission(store, request, "orders.settle");
  if (!auth.ok) return auth.response;
  const input = validateInput(orderSettleSchema, request.body);
  if (!input.ok) return input.response;
  const updated: string[] = [];
  for (const id of new Set(input.value.ids)) {
    await orderInTurn(async () => {
      const order = await readOrder(store, id, now);
      const settled = order && settleMoney(order.status);
      if (!order || !settled?.ok) return;
      const version = order.version + 1;
      await putOrder(store, { ...order, status: settled.status, version });
      await auditOrder(store, request, auth.staff, "changedStatus", order, [
        { field: "money", before: order.status.money, after: "settled" },
      ]);
      updated.push(id);
    });
  }
  return ok({ updated });
};
