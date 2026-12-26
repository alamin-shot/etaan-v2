import { Panel } from "@/components/shared/admin/Panel";
import { SkuGrid } from "@/components/shared/admin/product/SkuGrid";
import { VariantsTab } from "@/components/pages/admin-product-editor/tabs/VariantsTab";
import type { VariantsPanelProps } from "@/types/components/pages/admin-product-variants";

// The Variants tab: product fields locked without products.edit; the stock grid has its own lock
// (inventory.edit, saved products only, L2).
export function VariantsPanel({
  productId,
  choices,
  addColour,
  readOnly,
  stockEditable,
  t,
}: VariantsPanelProps) {
  return (
    <div className="flex flex-col gap-6">
      <fieldset disabled={readOnly} className="min-w-0">
        <VariantsTab choices={choices} addColour={addColour} t={t} />
      </fieldset>
      {choices.chosenColours.length && choices.chosenSizes.length ? null : (
        <Panel id="editor-stock" title={t.fields.stock}>
          <p className="px-5 py-4 text-sm text-fg-muted">{t.guide.noStock}</p>
        </Panel>
      )}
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
