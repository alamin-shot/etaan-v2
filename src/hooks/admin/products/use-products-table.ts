"use client";

import { useSearchParams } from "next/navigation";

import { useListParams } from "@/hooks/admin/common/use-list-params";
import { usePermission } from "@/hooks/admin/common/use-permission";
import { useProductBulk } from "@/hooks/admin/products/use-product-bulk";
import { useTableDensity } from "@/hooks/admin/products/use-table-density";
import type { AdminProductsText } from "@/types/components/pages/admin-products";
import type { ProductsTableState } from "@/types/hooks/admin-products";

const EXPORT_URL = "/api/admin/products/export";

// The products table (plan 17 §1): sort in the URL, ticked rows + bulk actions, row height,
// and what this role may do. The selection resets whenever the list view (URL) changes.
export function useProductsTable(t: AdminProductsText): ProductsTableState {
  const view = useSearchParams().toString();
  const bulk = useProductBulk(view, t);
  return {
    list: useListParams(),
    bulk,
    density: useTableDensity(),
    can: usePermission(),
    exportHref: `${EXPORT_URL}?ids=${encodeURIComponent([...bulk.selection.selected].join(","))}`,
  };
}
