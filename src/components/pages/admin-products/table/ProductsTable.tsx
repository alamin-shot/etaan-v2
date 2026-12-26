"use client";

import { productColumns } from "./product-columns";
import { ProductRowCard } from "./ProductRowCard";
import { RowActionsMenu } from "@/components/pages/admin-products/actions/RowActionsMenu";
import { TableDialogs } from "@/components/pages/admin-products/dialogs/TableDialogs";
import { BulkActionBar } from "@/components/shared/admin/list/BulkActionBar";
import { DataTable } from "@/components/shared/admin/data-table";
import { peekColumn } from "@/components/shared/admin/side-panel/peek-column";
import { useProductsTable } from "@/hooks/admin/products/use-products-table";
import { cn } from "@/lib/cn";
import type {
  ProductsTableProps,
  ProductTableRow,
} from "@/types/components/pages/admin-products";

// The products table leaf (plan 17 §1): rows come from the server; sorting and filters change
// the URL, bulk actions save and refresh the server list.
export function ProductsTable(props: ProductsTableProps) {
  const { rows, peek, t } = props;
  const table = useProductsTable(props);
  const { list, bulk, bulkButtons, actions, density, bin } = table;
  const cells = {
    ...table.cells,
    actions: actions.canEdit ? actions : undefined,
  };
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        (list.pending || actions.pending || bin.pending) && "opacity-60",
      )}
    >
      <DataTable
        caption={t.products.heading}
        rows={rows}
        columns={[
          ...productColumns(cells),
          peekColumn<ProductTableRow>(peek, (row) => row),
        ]}
        card={(row) => <ProductRowCard row={row} {...cells} />}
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
      <TableDialogs {...props} table={table} />
    </div>
  );
}
