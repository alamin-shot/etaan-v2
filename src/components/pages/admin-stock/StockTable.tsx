import { StockButton } from "./edit/StockButton";
import { ShortTime } from "@/components/shared/admin";
import { AdminList, ListEmpty } from "@/components/shared/admin/list";
import { ProductNameCell } from "@/components/shared/admin/product/ProductNameCell";
import { ProductThumb } from "@/components/shared/admin/product/ProductThumb";
import { StockText } from "@/components/shared/admin/product/StockText";
import { displayRows } from "@/lib/admin/products/display-rows";
import { stockHref } from "@/lib/admin/stock/stock-tabs";
import { stockEditText } from "@/lib/admin/stock/stock-edit-text";
import type { ProductTableRow } from "@/types/components/pages/admin-products";
import type { StockTableProps } from "@/types/components/pages/admin-stock";

// The rows; on a phone the same facts as cards. Server rendered: only "Edit stock" is a client leaf.
export function StockTable({
  list,
  query,
  colours,
  t,
  tStock,
}: StockTableProps) {
  const c = tStock.columns;
  const text = stockEditText(t, tStock);
  const edit = ({ id, name }: ProductTableRow) =>
    colours ? (
      <StockButton product={{ id, name }} colours={colours} t={text} />
    ) : null;
  const thumb = (row: ProductTableRow) => <ProductThumb row={row} />;
  const name = (row: ProductTableRow) => (
    <ProductNameCell row={row} t={t.products} />
  );
  const stock = (row: ProductTableRow) => (
    <StockText stock={row.stock} t={t.products} />
  );
  return (
    <AdminList
      caption={tStock.heading}
      rows={displayRows(list.items, t.today)}
      rowId={(row) => row.id}
      rowName={(row) => row.name}
      columns={[
        { id: "image", header: c.image, cell: thumb },
        { id: "name", header: c.name, cell: name },
        { id: "category", header: c.category, cell: (r) => r.category.name },
        { id: "stock", header: c.stock, cell: stock },
        {
          id: "updated",
          header: c.updated,
          cell: (row) => <ShortTime time={row.updated} />,
        },
        ...(colours
          ? [{ id: "edit", header: c.edit, cell: edit, align: "end" as const }]
          : []),
      ]}
      card={(row) => (
        <div className="flex items-start gap-3">
          {thumb(row)}
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            {name(row)}
            {stock(row)}
          </div>
          {edit(row)}
        </div>
      )}
      empty={
        query.q || query.category ? undefined : (
          <ListEmpty text={tStock.empty[query.stock]} />
        )
      }
      pages={{ ...list, hrefFor: (n) => stockHref(query, n) }}
      t={t.list}
    />
  );
}
