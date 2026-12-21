"use client";

import { productColumns } from "./product-columns";
import { LazyBulkDialogs } from "@/components/pages/admin-products/dialogs/LazyBulkDialogs";
import { BulkActionBar } from "@/components/shared/admin/list/BulkActionBar";
import { DataTable } from "@/components/shared/admin/data-table";
import { useProductsTable } from "@/hooks/admin/products/use-products-table";
import { cn } from "@/lib/cn";
import type { ProductsTableProps } from "@/types/components/pages/admin-products";
import type { BulkAction } from "@/types/components/shared/admin-list";

// The products table leaf (plan 17 §1): rows come from the server; sorting and filters change
// the URL, bulk actions save and refresh the server list.
export function ProductsTable({ rows, categories, t }: ProductsTableProps) {
  const { list, bulk, density, can, exportHref } = useProductsTable(t.products);
  const canEdit = can("products.edit");
  const actions: BulkAction[] = [
    ...(canEdit
      ? (["publish", "setCategory"] as const).map((id) => ({
          id,
          label: t.products.bulk[id],
          onSelect: () => bulk.open(id),
        }))
      : []),
    ...(can("products.export")
      ? [
          {
            id: "export",
            label: t.products.exportSelected,
            href: exportHref,
          },
        ]
      : []),
    ...(canEdit
      ? [
          {
            id: "archive",
            label: t.products.bulk.archive,
            danger: true,
            onSelect: () => bulk.open("archive"),
          },
        ]
      : []),
  ];
  return (
    <div className={cn("flex flex-col gap-3", list.pending && "opacity-60")}>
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
        })}
        rowId={(row) => row.id}
        rowName={(row) => row.name}
        t={t.list}
        sort={list.sort}
        onSort={list.toggleSort}
        density={density.density}
        selection={
          actions.length
            ? {
                selected: bulk.selection.selected,
                onToggle: bulk.selection.toggle,
                onToggleAll: bulk.selection.toggleAll,
              }
            : undefined
        }
      />
      <BulkActionBar
        count={bulk.selection.count}
        actions={actions}
        onClear={bulk.selection.clear}
        t={t.list}
      />
      {bulk.selection.count ? (
        <LazyBulkDialogs bulk={bulk} categories={categories} t={t} />
      ) : null}
    </div>
  );
}
