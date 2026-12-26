import { ORDER_AMOUNTS, ORDER_SOURCES } from "@/constants/admin/order-desk";
import { ALL_DISTRICT_OPTIONS } from "@/lib/geo/region-options";
import type {
  FilterOption,
  ListFilter,
} from "@/types/components/shared/admin-filters";
import type { OrderDeskChoices } from "@/types/components/pages/admin-orders";

// The order desk's own filters, behind "More filters" (BACKEND-ADMIN §13).
export function deskFilters({ t, couriers, tags }: OrderDeskChoices) {
  const select = (name: string, label: string, options: FilterOption[]) => ({
    kind: "select" as const,
    name,
    label,
    options,
  });
  const f = t.filters;
  const filters: ListFilter[] = [
    select(
      "source",
      f.source,
      ORDER_SOURCES.map((value) => ({ value, label: t.source[value] })),
    ),
    select("tag", f.tag, tags.options),
    select(
      "amount",
      f.amount,
      ORDER_AMOUNTS.map((value) => ({ value, label: t.amounts[value] })),
    ),
    select("courier", f.courier, couriers),
    select("district", f.district, ALL_DISTRICT_OPTIONS),
  ];
  return filters;
}
