import { ProductPrice } from "./ProductPrice";
import { ProductStock } from "./ProductStock";
import { ProductNameCell } from "@/components/shared/admin/product/ProductNameCell";
import { ProductThumb } from "@/components/shared/admin/product/ProductThumb";
import { RowActions } from "@/components/pages/admin-products/actions/RowActions";
import { ShortTime } from "@/components/shared/admin/ShortTime";
import { StatusBadge } from "@/components/shared/admin/list/StatusBadge";
import type { AdminColumn } from "@/types/components/shared/admin-list";
import type {
  ProductCellText,
  ProductTableRow,
} from "@/types/components/pages/admin-products";

// Columns of the products table (plan 17 §1). Sortable ids match PRODUCT_SORTS.
export function productColumns({
  products: t,
  status,
  actions,
  quick,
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
      cell: (row) => <ProductPrice row={row} quick={quick} />,
    },
    {
      id: "stock",
      header: t.columns.stock,
      cell: (row) => <ProductStock row={row} quick={quick} t={t} />,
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
