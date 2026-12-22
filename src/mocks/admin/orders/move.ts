import { movePermission } from "@/lib/orders/move-permission";
import { moveDelivery } from "@/lib/orders/order-transitions";
import { bearerStaff } from "@/mocks/admin/auth/bearer-staff";
import { auditOrder } from "@/mocks/admin/orders/audit-order";
import { changeOrder } from "@/mocks/admin/orders/change-order";
import { returnStock } from "@/mocks/admin/orders/return-stock";
import { fail } from "@/mocks/helpers/respond";
import { validateInput } from "@/mocks/helpers/validate-input";
import { orderMoveSchema } from "@/validations/api/admin/order-change-schemas";
import type { MockHandler } from "@/types/mocks/handler";

// POST /admin/orders/{id}/status { to, version, courier?, reason? } (plan 22 §4.6, §4.8). Only the
// allowed next steps; a refused one is written to the audit log too. Cancelled or returned: the
// pieces go back into stock.
export const moveOrder: MockHandler = async (request, context) => {
  const { store, now } = context;
  const auth = await bearerStaff(store, request);
  if (!auth.ok) return auth.response;
  const input = validateInput(orderMoveSchema, request.body);
  if (!input.ok) return input.response;
  const move = input.value;
  const { staff } = auth;
  return changeOrder(context, move.version, async (order) => {
    const from = order.status.delivery;
    if (!staff.permissions.includes(movePermission(from, move.to))) {
      return { ok: false, response: fail(403, "FORBIDDEN", "Forbidden.") };
    }
    const moved = moveDelivery(order.status, move.to);
    const changes = [{ field: "status", before: from, after: move.to }];
    if (!moved.ok) {
      await auditOrder(store, request, staff, "refusedStatus", order, changes);
      const message = "This step is not possible now.";
      return { ok: false, response: fail(409, moved.code, message) };
    }
    if (move.to === "cancelled" || move.to === "returned") {
      await returnStock(context, order);
    }
    await auditOrder(store, request, staff, "changedStatus", order, changes);
    const step = { status: move.to, at: now.toISOString() };
    return {
      ok: true,
      order: {
        ...order,
        status: moved.status,
        timeline: [...order.timeline, step],
        courier: move.to === "shipped" ? move.courier : order.courier,
        cancelReason:
          move.to === "cancelled" ? move.reason : order.cancelReason,
      },
    };
  });
};
