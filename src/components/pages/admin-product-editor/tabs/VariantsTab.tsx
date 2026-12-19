import { ColoursField } from "@/components/pages/admin-product-editor/fields/ColoursField";
import { SizesField } from "@/components/pages/admin-product-editor/fields/SizesField";
import { SkuGrid } from "@/components/pages/admin-product-editor/fields/SkuGrid";
import { MoneyField } from "@/components/shared/form";
import type { VariantsTabProps } from "@/types/components/pages/admin-product-editor";

// Colours (ordered), sizes of the size set, one price for every SKU (plan 17 §1, D-262).
export function VariantsTab({ productId, choices, t }: VariantsTabProps) {
  return (
    <div className="flex flex-col gap-6">
      <ColoursField choices={choices} t={t} />
      <SizesField sizes={choices.sizes} t={t} />
      <div className="grid gap-5 md:grid-cols-2">
        <MoneyField name="price" label={t.fields.price} required />
        <MoneyField
          name="compareAtPrice"
          label={t.fields.compareAt}
          hint={t.fields.compareAtHint}
        />
      </div>
      <SkuGrid
        productId={productId}
        colours={choices.chosenColours}
        sizes={choices.chosenSizes}
        t={t}
      />
    </div>
  );
}
