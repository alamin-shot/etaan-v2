"use client";

import { useSearchParams } from "next/navigation";

import { useListParams } from "@/hooks/admin/common/use-list-params";
import { usePermission } from "@/hooks/admin/common/use-permission";
import { useProductBulk } from "@/hooks/admin/products/use-product-bulk";
import { useProductRowActions } from "@/hooks/admin/products/use-product-row-actions";
import { bulkActions } from "@/lib/admin/products/bulk-actions";
import { useTableDensity } from "@/hooks/admin/products/use-table-density";
import type { AdminMessages } from "@/types/forms/admin";
import type { ProductsTableState } from "@/types/hooks/admin-products";

const EXPORT_URL = "/admin/api/products/export";

// The products table (plan 17 §1): sort in the URL, ticked rows + bulk actions, row height,
// and what this role may do. The selection resets whenever the list view (URL) changes.
export function useProductsTable(t: AdminMessages): ProductsTableState {
  const view = useSearchParams().toString();
  const bulk = useProductBulk(view, t.products);
  const can = usePermission();
  return {
    list: useListParams(),
    bulk,
    density: useTableDensity(),
    actions: useProductRowActions(can, bulk.setNotice, t),
    bulkButtons: bulkActions(
      can,
      bulk.open,
      `${EXPORT_URL}?ids=${encodeURIComponent([...bulk.selection.selected].join(","))}`,
      t.products,
    ),
  };
}
