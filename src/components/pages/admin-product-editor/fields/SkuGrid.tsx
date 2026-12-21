import { StockCell } from "@/components/pages/admin-product-editor/fields/StockCell";
import { Panel } from "@/components/shared/admin/Panel";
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
    <Panel id="editor-stock" title={f.stock} description={f.skusCaption}>
      {/* Focusable: staff who only read stock have no field inside to scroll with the keyboard. */}
      <div
        role="group"
        aria-labelledby="editor-stock"
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        className="relative overflow-x-auto"
      >
        <table
          aria-labelledby="editor-stock"
          className="w-full border-collapse text-sm"
        >
          <thead className="bg-bg-subtle text-xs text-fg-muted">
            <tr>
              <td className="px-5 py-3" />
              {sizes.map((size) => (
                <th
                  key={size}
                  scope="col"
                  className="px-3 py-3 text-start font-medium"
                >
                  {size}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {colours.map((colour) => (
              <tr key={colour.value} className="border-t border-border">
                <th scope="row" className="px-5 py-3 text-start font-medium">
                  {colour.label}
                </th>
                {sizes.map((size) => (
                  <td key={size} className="p-3 align-top">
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
      <p className="border-t border-border px-5 py-4 text-xs text-fg-muted">
        {productId ? f.stockNew : f.stockAfterCreate}
      </p>
    </Panel>
  );
}
