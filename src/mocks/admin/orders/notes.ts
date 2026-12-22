import { requireStaffPermission } from "@/mocks/admin/auth/bearer-staff";
import { auditOrder } from "@/mocks/admin/orders/audit-order";
import { changeOrder } from "@/mocks/admin/orders/change-order";
import { newId } from "@/mocks/helpers/secure-token";
import { validateInput } from "@/mocks/helpers/validate-input";
import { orderNoteRequestSchema } from "@/validations/api/admin/order-change-schemas";
import type { MockHandler } from "@/types/mocks/handler";

// POST /admin/orders/{id}/notes { text } (D-282 Q13): for staff only, newest first. orders.notes.
// No version: a note never gets in the way of another change.
export const addOrderNote: MockHandler = async (request, context) => {
  const { store, now } = context;
  const auth = await requireStaffPermission(store, request, "orders.notes");
  if (!auth.ok) return auth.response;
  const input = validateInput(orderNoteRequestSchema, request.body);
  if (!input.ok) return input.response;
  return changeOrder(context, null, async (order) => {
    await auditOrder(store, request, auth.staff, "addedNote", order);
    const note = {
      id: newId("note"),
      at: now.toISOString(),
      author: auth.staff.name,
      text: input.value.text,
    };
    return { ok: true, order: { ...order, notes: [note, ...order.notes] } };
  });
};
