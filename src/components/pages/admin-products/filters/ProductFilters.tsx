import { FilterBar } from "@/components/shared/admin/list";
import { PRODUCT_STATUSES } from "@/constants/catalog/product-status";
import { PRODUCT_STOCK_FILTERS } from "@/constants/admin/products";
import type { ProductFiltersProps } from "@/types/components/pages/admin-products";
import type { ListFilter } from "@/types/components/shared/admin-filters";

// The products filters (plan 17 §1), built on the server; FilterBar keeps them in the URL and the
// rarely used ones behind "More filters" (D-310).
export function ProductFilters({ options, t }: ProductFiltersProps) {
  const label = t.products.filters;
  const filters: ListFilter[] = [
    { kind: "search", name: "q", label: label.q },
    {
      kind: "select",
      name: "status",
      label: label.status,
      options: PRODUCT_STATUSES.map((value) => ({
        value,
        label: t.productStatus[value],
      })),
    },
    {
      kind: "select",
      name: "category",
      label: label.category,
      options: options.categories,
    },
    {
      kind: "select",
      name: "stock",
      label: label.stock,
      options: PRODUCT_STOCK_FILTERS.map((value) => ({
        value,
        label: t.products.stock[value],
      })),
    },
  ];
  const more: ListFilter[] = [
    { kind: "select", name: "type", label: label.type, options: options.types },
    {
      kind: "select",
      name: "season",
      label: label.season,
      options: options.seasons,
    },
    { kind: "select", name: "fit", label: label.fit, options: options.fits },
  ];
  return <FilterBar filters={filters} more={more} t={t.list} />;
}
