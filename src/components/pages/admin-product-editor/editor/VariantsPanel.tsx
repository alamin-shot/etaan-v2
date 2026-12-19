import { SkuGrid } from "@/components/pages/admin-product-editor/fields/SkuGrid";
import { VariantsTab } from "@/components/pages/admin-product-editor/tabs/VariantsTab";
import type { VariantsPanelProps } from "@/types/components/pages/admin-product-variants";

// The Variants tab: product fields locked without products.edit; the stock grid has its own lock
// (inventory.edit, saved products only, L2).
export function VariantsPanel({
  productId,
  choices,
  readOnly,
  stockEditable,
  t,
}: VariantsPanelProps) {
  return (
    <div className="flex flex-col gap-6">
      <fieldset disabled={readOnly} className="min-w-0">
        <VariantsTab choices={choices} t={t} />
      </fieldset>
      <fieldset disabled={!stockEditable} className="min-w-0">
        <SkuGrid
          productId={productId}
          colours={choices.chosenColours}
          sizes={choices.chosenSizes}
          stockIndex={choices.stockIndex}
          t={t}
        />
      </fieldset>
    </div>
  );
}
