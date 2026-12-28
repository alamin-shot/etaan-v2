import { PRODUCT_LABELS_MAX } from "@/constants/admin/product-tools";
import { skuId } from "@/lib/catalog/sku-id";
import type { AdminProductDetail } from "@/types/api/admin/products";

// An item without a barcode (the backend sends "") gets its product code.
// One label per colour and size, or one per piece in stock. `cut`: there were too many for one page.
export function labelList(
  { id, stock }: Pick<AdminProductDetail, "id" | "stock">,
  perPiece: boolean,
) {
  const all = stock.flatMap(({ colour, size, qty, barcode }) =>
    Array.from({ length: perPiece ? qty : 1 }, (_, copy) => ({
      key: `${colour}-${size}-${copy}`,
      colour,
      size,
      code: barcode || skuId(id, colour, size),
    })),
  );
  return {
    labels: all.slice(0, PRODUCT_LABELS_MAX),
    cut: all.length > PRODUCT_LABELS_MAX,
  };
}
