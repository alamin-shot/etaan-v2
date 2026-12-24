import { ProductNameCell } from "./ProductNameCell";
import { ProductThumb } from "./ProductThumb";
import { RowActions } from "@/components/pages/admin-products/actions/RowActions";
import { ShortTime } from "@/components/shared/admin/ShortTime";
import { StatusBadge } from "@/components/shared/admin/list/StatusBadge";
import { cn } from "@/lib/cn";
import type { AdminColumn } from "@/types/components/shared/admin-list";
import type {
  ProductCellText,
  ProductTableRow,
} from "@/types/components/pages/admin-products";

const STOCK_CLASS = {
  in_stock: undefined,
  low: "font-medium text-warning",
  out: "font-medium text-danger",
};

// Columns of the products table (plan 17 §1). Sortable ids match PRODUCT_SORTS.
export function productColumns({
  products: t,
  status,
  actions,
}: ProductCellText): AdminColumn<ProductTableRow>[] {
  return [
    {
      id: "image",
      header: t.columns.image,
      cell: (row) => <ProductThumb row={row} />,
    },
    {
      id: "name",
      header: t.columns.name,
      sortable: true,
      cell: (row) => <ProductNameCell row={row} t={t} />,
    },
    {
      id: "status",
      header: t.columns.status,
      cell: (row) => (
        <StatusBadge status={row.status} label={status[row.status]} />
      ),
    },
    {
      id: "category",
      header: t.columns.category,
      cell: (row) => row.category.name,
    },
    {
      id: "price",
      header: t.columns.price,
      sortable: true,
      align: "end",
      cell: (row) => (
        <span className="font-semibold text-accent tabular-nums">
          {row.priceText}
        </span>
      ),
    },
    {
      id: "stock",
      header: t.columns.stock,
      cell: (row) => (
        <span className={cn("whitespace-nowrap", STOCK_CLASS[row.stock])}>
          {t.stock[row.stock]}
        </span>
      ),
    },
    {
      id: "updated",
      header: t.columns.updated,
      sortable: true,
      cell: (row) => (
        <span className="text-fg-muted">
          <ShortTime time={row.updated} />
        </span>
      ),
    },
    ...(actions
      ? [
          {
            id: "actions",
            header: t.columns.actions,
            align: "end" as const,
            cell: (row: ProductTableRow) => (
              <RowActions row={row} actions={actions} t={t.rowActions} />
            ),
          },
        ]
      : []),
  ];
}
