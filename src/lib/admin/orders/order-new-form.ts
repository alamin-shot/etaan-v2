import {
  emptyOrderItems,
  orderItemsBody,
} from "@/lib/admin/orders/order-items";
import { toBdPhone } from "@/lib/auth/to-bd-phone";
import { addressFormValues } from "@/lib/checkout/address-values";
import type { OrderCreate } from "@/types/api/admin/order-desk";
import type { Address } from "@/types/api/checkout";
import type {
  OrderItemLine,
  OrderNewValues,
} from "@/types/forms/admin-order-desk";

export const emptyOrderNew = (
  address: Address | null = null,
  lines: OrderItemLine[] = [],
): OrderNewValues => ({
  ...emptyOrderItems(),
  ...addressFormValues({ address, customer: null }),
  lines,
  source: "",
  staffNote: "",
  confirmed: false,
});

// Checked values → the order. Phone and source were checked, so what stands behind ?? and || is never
// sent.
export const toOrderCreate = (
  values: OrderNewValues,
  checkoutId?: string,
): OrderCreate => {
  const { source, staffNote, confirmed, name, email, divisionCode } = values;
  const { districtCode, area, street, note, phone } = values;
  return {
    ...orderItemsBody(values),
    ...(checkoutId && { checkoutId }),
    source: source || "phone",
    note: staffNote,
    confirmed,
    address: {
      name,
      phone: toBdPhone(phone) ?? phone,
      email: email || null,
      divisionCode,
      districtCode,
      area,
      street,
      note,
    },
  };
};
