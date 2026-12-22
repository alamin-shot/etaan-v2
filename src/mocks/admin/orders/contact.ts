import { deliveryFee } from "@/lib/pricing/delivery-fee";
import { contactIsOpen } from "@/lib/orders/order-transitions";
import { requireStaffPermission } from "@/mocks/admin/auth/bearer-staff";
import { auditOrder } from "@/mocks/admin/orders/audit-order";
import { changeOrder } from "@/mocks/admin/orders/change-order";
import { deliveryTerms } from "@/mocks/handlers/checkout/delivery-terms";
import { fail } from "@/mocks/helpers/respond";
import { validateInput } from "@/mocks/helpers/validate-input";
import { orderContactSchema } from "@/validations/api/admin/order-change-schemas";
import type { MockHandler } from "@/types/mocks/handler";

const FIELDS = [
  "name",
  "phone",
  "email",
  "divisionCode",
  "districtCode",
  "area",
  "street",
  "note",
] as const;

// PATCH /admin/orders/{id}/contact { version, address } (D-282 Q12): until the parcel ships.
// orders.edit. A district with another delivery fee is refused: the customer agreed to the total.
export const updateOrderContact: MockHandler = async (request, context) => {
  const { store } = context;
  const auth = await requireStaffPermission(store, request, "orders.edit");
  if (!auth.ok) return auth.response;
  const input = validateInput(orderContactSchema, request.body);
  if (!input.ok) return input.response;
  const { version, address } = input.value;
  return changeOrder(context, version, async (order) => {
    if (!contactIsOpen(order.status.delivery)) {
      const message = "The parcel is already on its way.";
      return { ok: false, response: fail(409, "ORDER_SHIPPED", message) };
    }
    const { rule, delivery } = deliveryTerms(address.districtCode);
    const { subtotal, delivery: paid } = order.pricing;
    if (deliveryFee(subtotal.amount, rule) !== paid.amount) {
      const message = "This district has another delivery fee.";
      return { ok: false, response: fail(409, "FEE_WOULD_CHANGE", message) };
    }
    const changes = FIELDS.filter((f) => address[f] !== order.address[f]).map(
      (field) => ({ field, before: null, after: null }),
    );
    await auditOrder(store, request, auth.staff, "updated", order, changes);
    return { ok: true, order: { ...order, address, delivery } };
  });
};
