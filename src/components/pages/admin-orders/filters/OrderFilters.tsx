import { FilterBar } from "@/components/shared/admin/list";
import {
  DELIVERY_STATUSES,
  MONEY_STATUSES,
} from "@/constants/orders/order-status";
import { calendarLabels } from "@/lib/admin/calendar-labels";
import { deskFilters } from "@/lib/admin/orders/desk-filters";
import type { OrderFiltersProps } from "@/types/components/pages/admin-orders";
import type { ListFilter } from "@/types/components/shared/admin-filters";

// Search, both statuses and the day range; FilterBar keeps them in the URL.
export function OrderFilters({ t, desk }: OrderFiltersProps) {
  const label = t.orders.filters;
  const date = {
    kind: "date",
    placeholder: label.datePlaceholder,
    labels: calendarLabels(t),
  } as const;
  const filters: ListFilter[] = [
    { kind: "search", name: "q", label: label.q },
    {
      kind: "select",
      name: "status",
      label: label.status,
      options: DELIVERY_STATUSES.map((value) => ({
        value,
        label: t.orders.delivery[value],
      })),
    },
    {
      kind: "select",
      name: "payment",
      label: label.payment,
      options: MONEY_STATUSES.map((value) => ({
        value,
        label: t.orders.money[value],
      })),
    },
    { ...date, name: "from", label: label.from },
    { ...date, name: "to", label: label.to },
  ];
  return (
    <FilterBar
      filters={filters}
      more={desk ? deskFilters(desk) : undefined}
      t={t.list}
    />
  );
}
