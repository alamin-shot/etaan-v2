import { skuId } from "@/lib/catalog/sku-id";
import type { SkuGridProps } from "@/types/components/pages/admin-product-editor";

// Read-only: one SKU per colour × size (stock comes with Inventory, batch 6).
export function SkuGrid({ productId, colours, sizes, t }: SkuGridProps) {
  if (colours.length === 0 || sizes.length === 0) return null;
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <caption className="mb-2 text-start text-sm font-medium">
          {t.fields.skus} ·{" "}
          <span className="font-normal text-fg-muted">
            {t.fields.skusCaption}
          </span>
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
                <td
                  key={size}
                  className="border border-border p-2 font-mono text-xs text-fg-muted"
                >
                  {productId
                    ? skuId(productId, colour.value, size)
                    : t.fields.skuPending}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
