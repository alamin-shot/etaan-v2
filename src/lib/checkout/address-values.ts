import { toBdPhone, toLocalPhone } from "@/lib/auth/to-bd-phone";
import type { Address, CheckoutSession } from "@/types/api/checkout";
import type { AddressFormValues } from "@/types/forms/checkout";

// What the address form starts with: the saved address, else the signed-in customer's name and
// contact, else nothing.
export function addressFormValues({
  address,
  customer,
}: Pick<CheckoutSession, "address" | "customer">): AddressFormValues {
  const from = address ?? customer;
  return {
    name: from?.name ?? "",
    phone: from?.phone ? toLocalPhone(from.phone) : "",
    email: from?.email ?? "",
    divisionCode: address?.divisionCode ?? "",
    districtCode: address?.districtCode ?? "",
    area: address?.area ?? "",
    street: address?.street ?? "",
    note: address?.note ?? "",
  };
}

// The checked form → the contract, or null if the phone is not a Bangladesh number.
export function toAddress(values: AddressFormValues): Address | null {
  const phone = toBdPhone(values.phone);
  return phone ? { ...values, phone, email: values.email || null } : null;
}
