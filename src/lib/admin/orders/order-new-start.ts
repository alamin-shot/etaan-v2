import "server-only";

import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { orderItemLines } from "@/lib/admin/orders/order-items";
import { emptyOrderNew } from "@/lib/admin/orders/order-new-form";
import { toLocalPhone } from "@/lib/auth/to-bd-phone";
import { staffData } from "@/lib/admin/staff-data";
import { unfinishedSchema } from "@/validations/api/admin/unfinished-schemas";
import { customerSchema } from "@/validations/api/admin/customer-schemas";
import { adminOrderSchema } from "@/validations/api/admin/order-schemas";
import { orderIdSchema } from "@/validations/api/orders/order-schemas";
import type { OrderNewStart } from "@/types/components/pages/admin-order-desk";
import type { RawSearchParams } from "@/types/params/listing";

const idOf = (value: string | string[] | undefined) =>
  orderIdSchema.safeParse(value).data;

// What the new order starts with: the items and address of another order or an unfinished checkout, a customer's last address,
// or nothing. An id that can't be read is simply an empty form.
export async function orderNewStart({
  copy,
  customer,
  checkout,
}: RawSearchParams): Promise<OrderNewStart> {
  const checkoutId = isModuleOn("delivery") ? idOf(checkout) : undefined;
  if (checkoutId) {
    const found = await staffData(
      { method: "GET", path: `/admin/unfinished-checkouts/${checkoutId}` },
      unfinishedSchema,
    );
    if (found.ok) {
      const { address } = found.data;
      const initial = emptyOrderNew(address, orderItemLines(found.data));
      return { initial, prefilled: true, checkoutId };
    }
  }
  const orderId = idOf(copy);
  if (orderId) {
    const order = await staffData(
      { method: "GET", path: `/admin/orders/${orderId}` },
      adminOrderSchema,
    );
    if (order.ok) {
      const { address } = order.data;
      const initial = emptyOrderNew(address, orderItemLines(order.data));
      return { initial, prefilled: true };
    }
  }
  const customerId = idOf(customer);
  if (customerId) {
    const found = await staffData(
      { method: "GET", path: `/admin/customers/${customerId}` },
      customerSchema,
    );
    if (found.ok) {
      const { name, phone, addresses } = found.data;
      const initial = emptyOrderNew(addresses[0] ?? null);
      return {
        initial: { ...initial, name, phone: toLocalPhone(phone) },
        prefilled: true,
      };
    }
  }
  return { initial: emptyOrderNew(), prefilled: false };
}
