import {
  CUSTOMER_FILTERS,
  CUSTOMER_GROUPS,
  CUSTOMER_SORTS,
} from "@/constants/admin/customers";
import type { AdminCustomersText } from "@/types/components/pages/admin-customer";
import type { ListFilter } from "@/types/components/shared/admin-filters";

// The filters above the customers. Headings that sort (plan 26) replace the last one.
export const customerFilters = (
  t: AdminCustomersText,
  sorts: boolean,
): ListFilter[] => [
  { kind: "search", name: "q", label: t.filters.q },
  {
    kind: "select",
    name: "status",
    label: t.filters.status,
    options: CUSTOMER_FILTERS.map((value) => ({
      value,
      label: t.status[value],
    })),
  },
  {
    kind: "select",
    name: "group",
    label: t.filters.group,
    options: CUSTOMER_GROUPS.map((value) => ({ value, label: t.group[value] })),
  },
  { kind: "search", name: "tag", label: t.filters.tag },
  ...(sorts
    ? []
    : [
        {
          kind: "select" as const,
          name: "sort",
          label: t.filters.sort,
          none: t.sort["-lastOrder"],
          options: CUSTOMER_SORTS.slice(1).map((value) => ({
            value,
            label: t.sort[value],
          })),
        },
      ]),
];
