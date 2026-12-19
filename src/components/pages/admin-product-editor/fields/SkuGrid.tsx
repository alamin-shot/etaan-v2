import { StockCell } from "@/components/pages/admin-product-editor/fields/StockCell";
import type { SkuGridProps } from "@/types/components/pages/admin-product-editor";

// One SKU per colour × size with its stock (L2, D-267). Saved SKUs get a number field; colours
// and sizes added since the last save start at 0 and get their stock after saving.
export function SkuGrid({
  productId,
  colours,
  sizes,
  stockIndex,
  t,
}: SkuGridProps) {
  if (colours.length === 0 || sizes.length === 0) return null;
  const f = t.fields;
  return (
    <div className="flex flex-col gap-2">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <caption className="mb-2 text-start text-sm font-medium">
            {f.stock} ·{" "}
            <span className="font-normal text-fg-muted">{f.skusCaption}</span>
          </caption>
          <thead>
            <tr>
              <td className="border border-border p-2" />
              {sizes.map((size) => (
                <th
                  key={size}
                  scope="col"
                  className="border border-border p-2 text-start font-medium"
                >
                  {size}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {colours.map((colour) => (
              <tr key={colour.value}>
                <th
                  scope="row"
                  className="border border-border p-2 text-start font-medium"
                >
                  {colour.label}
                </th>
                {sizes.map((size) => (
                  <td key={size} className="border border-border p-2 align-top">
                    <StockCell
                      productId={productId}
                      colour={colour}
                      size={size}
                      index={stockIndex(colour.value, size)}
                      t={t}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-fg-muted">
        {productId ? f.stockNew : f.stockAfterCreate}
      </p>
    </div>
  );
}
