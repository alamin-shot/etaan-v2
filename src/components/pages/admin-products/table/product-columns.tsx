import { ProductNameCell } from "./ProductNameCell";
import { ProductThumb } from "./ProductThumb";
import { StatusBadge } from "@/components/shared/admin/list";
import type { AdminColumn } from "@/types/components/shared/admin-list";
import type {
  ProductCellText,
  ProductTableRow,
} from "@/types/components/pages/admin-products";

// Columns of the products table (plan 17 §1). Sortable ids match PRODUCT_SORTS.
export function productColumns({
  products: t,
  status,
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
      cell: (row) => row.priceText,
    },
    { id: "stock", header: t.columns.stock, cell: (row) => t.stock[row.stock] },
    {
      id: "updated",
      header: t.columns.updated,
      sortable: true,
      cell: (row) => row.updatedText,
    },
  ];
}
