import { ProductChangeDialog } from "./ProductChangeDialog";
import { QuickEditDialog } from "./QuickEditDialog";
import { LazyStockDrawer } from "@/components/shared/admin/product/LazyStockDrawer";
import type { ProductChangeDialogsProps } from "@/types/components/pages/admin-product-change-parts";

// One row's price or stock, or many products at once.
export function ProductChangeDialogs({
  quick,
  categories,
  ...props
}: ProductChangeDialogsProps) {
  const { setup, many, t } = props;
  const { row, part, close } = quick;
  return (
    <>
      {row && part === "price" ? (
        <QuickEditDialog
          key={row.id}
          {...{ row, categories, setup, t }}
          onClose={close}
        />
      ) : null}
      {row && part === "stock" ? (
        <LazyStockDrawer
          key={row.id}
          product={row}
          colours={setup.colours}
          t={setup.stock}
          open
          onClose={close}
        />
      ) : null}
      {many.open ? <ProductChangeDialog {...props} /> : null}
    </>
  );
}
