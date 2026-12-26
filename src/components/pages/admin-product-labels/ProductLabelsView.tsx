import { ProductLabelsData } from "./ProductLabelsData";
import { PrintPage } from "@/components/shared/admin/print";
import type { ProductLabelsViewProps } from "@/types/components/pages/admin-product-tools";

// /admin/products/{id}/labels?copies=stock: a label for the tag of every piece.
export function ProductLabelsView(props: ProductLabelsViewProps) {
  return (
    <PrintPage>
      <ProductLabelsData {...props} />
    </PrintPage>
  );
}
