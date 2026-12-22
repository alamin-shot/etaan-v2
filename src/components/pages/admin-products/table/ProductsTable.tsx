"use client";

import { productColumns } from "./product-columns";
import { RowActionsMenu } from "@/components/pages/admin-products/actions/RowActionsMenu";
import { LazyBulkDialogs } from "@/components/pages/admin-products/dialogs/LazyBulkDialogs";
import { BulkActionBar } from "@/components/shared/admin/list/BulkActionBar";
import { DataTable } from "@/components/shared/admin/data-table";
import { useProductsTable } from "@/hooks/admin/products/use-products-table";
import { cn } from "@/lib/cn";
import type { ProductsTableProps } from "@/types/components/pages/admin-products";

// The products table leaf (plan 17 §1): rows come from the server; sorting and filters change
// the URL, bulk actions save and refresh the server list.
export function ProductsTable({ rows, categories, t }: ProductsTableProps) {
  const { list, bulk, bulkButtons, actions, density } = useProductsTable(t);
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        (list.pending || actions.pending) && "opacity-60",
      )}
    >
      {bulk.notice ? (
        <p
          role={bulk.notice.kind === "error" ? "alert" : "status"}
          className={cn(
            "text-sm",
            bulk.notice.kind === "error" ? "text-danger" : "text-success",
          )}
        >
          {bulk.notice.text}
        </p>
      ) : null}
      <DataTable
        caption={t.products.heading}
        rows={rows}
        columns={productColumns({
          products: t.products,
          status: t.productStatus,
          actions: actions.canEdit ? actions : undefined,
        })}
        rowId={(row) => row.id}
        rowName={(row) => row.name}
        t={t.list}
        sort={list.sort}
        onSort={list.toggleSort}
        density={density.density}
        selection={
          bulkButtons.length
            ? {
                selected: bulk.selection.selected,
                onToggle: bulk.selection.toggle,
                onToggleAll: bulk.selection.toggleAll,
              }
            : undefined
        }
      />
      <RowActionsMenu actions={actions} t={t} />
      <BulkActionBar
        count={bulk.selection.count}
        actions={bulkButtons}
        onClear={bulk.selection.clear}
        t={t.list}
      />
      {bulk.selection.count ? (
        <LazyBulkDialogs bulk={bulk} categories={categories} t={t} />
      ) : null}
    </div>
  );
}
