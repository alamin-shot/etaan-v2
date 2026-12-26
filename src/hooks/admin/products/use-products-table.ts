"use client";

import { useSearchParams } from "next/navigation";

import { useListParams } from "@/hooks/admin/common/use-list-params";
import { usePermission } from "@/hooks/admin/common/use-permission";
import { useProductBulk } from "@/hooks/admin/products/use-product-bulk";
import { useProductRowActions } from "@/hooks/admin/products/use-product-row-actions";
import { listView } from "@/lib/admin/list/panel-param";
import { useProductsBin } from "@/hooks/admin/products/use-products-bin";
import { bulkActions } from "@/lib/admin/products/bulk-actions";
import { useTableDensity } from "@/hooks/admin/products/use-table-density";
import { useDisclosure } from "@/hooks/common/use-disclosure";
import { useQuickRow } from "@/hooks/admin/products/use-quick-row";
import type {
  ProductsTableInput,
  ProductsTableState,
} from "@/types/hooks/admin-products";

const EXPORT_URL = "/admin/products/export";

// The products table (plan 17 §1): sort in the URL, ticked rows + bulk actions, row height,
// and what this role may do. The selection resets whenever the list view (URL) changes.
export function useProductsTable({
  t,
  bin: binText,
  tools,
  changes,
}: ProductsTableInput): ProductsTableState {
  const view = listView(useSearchParams());
  const bulk = useProductBulk(view, t.products);
  const can = usePermission();
  const ids = [...bulk.selection.selected];
  const bin = useProductsBin(tools, ids);
  const many = useDisclosure();
  const quick = useQuickRow();
  const canBin = binText && can("products.delete");
  return {
    bin,
    many,
    quick,
    cells: {
      products: t.products,
      status: t.productStatus,
      quick:
        changes && can("products.edit")
          ? {
              open: quick.open,
              stock: can("inventory.edit"),
              t: changes.t.quick,
            }
          : undefined,
    },
    list: useListParams(),
    bulk,
    density: useTableDensity(),
    actions: useProductRowActions(
      can,
      bulk.setNotice,
      t,
      canBin ? bin.remove : undefined,
    ),
    bulkButtons: [
      ...bulkActions(
        can,
        bulk.open,
        `${EXPORT_URL}?ids=${encodeURIComponent(ids.join(","))}`,
        t.products,
      ),
      ...(changes?.many
        ? [{ id: "many", label: changes.t.open, onSelect: many.onOpen }]
        : []),
      ...(canBin
        ? [
            {
              id: "bin",
              label: tools.actions.delete,
              danger: true,
              onSelect: bin.ask,
            },
          ]
        : []),
    ],
  };
}
