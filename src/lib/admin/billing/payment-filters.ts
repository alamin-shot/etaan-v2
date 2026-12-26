import { PAYMENT_DIRECTIONS, PAYMENT_WAYS } from "@/constants/admin/billing";
import { dayFilters } from "@/lib/admin/list/day-filters";
import type { ListFilter } from "@/types/components/shared/admin-filters";
import type { AdminMessages } from "@/types/forms/admin";
import type { BillingText } from "@/types/forms/admin-billing";

// How the payments can be narrowed down.
export function paymentFilters(
  admin: AdminMessages,
  t: BillingText,
): ListFilter[] {
  const p = t.payments;
  return [
    { kind: "search", name: "q", label: p.q },
    {
      kind: "select",
      name: "method",
      label: p.way,
      options: PAYMENT_WAYS.map((value) => ({ value, label: t.way[value] })),
    },
    {
      kind: "select",
      name: "direction",
      label: p.direction,
      options: PAYMENT_DIRECTIONS.map((value) => ({
        value,
        label: t.direction[value],
      })),
    },
    ...dayFilters(admin, p),
  ];
}
