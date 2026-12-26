import { ColoursField } from "@/components/pages/admin-product-editor/fields/ColoursField";
import { SizesField } from "@/components/pages/admin-product-editor/fields/SizesField";
import { MoneyField, TextField } from "@/components/shared/form";
import { FieldCard } from "@/components/shared/admin/editor";
import type { VariantsTabProps } from "@/types/components/pages/admin-product-editor";

// Colours (ordered), sizes of the size set, one price for every SKU, the low-stock alert (plan 17
// §1, D-262, L2). The stock grid sits below, outside this tab's lock (inventory.edit).
export function VariantsTab({ choices, addColour, t }: VariantsTabProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 xl:grid-cols-2">
        <ColoursField choices={choices} addColour={addColour} t={t} />
        <SizesField sizes={choices.sizes} t={t} />
      </div>
      <FieldCard title={t.guide.cards.price}>
        <div className="grid gap-5 md:grid-cols-3">
          <MoneyField name="price" label={t.fields.price} required />
          <MoneyField
            name="compareAtPrice"
            label={t.fields.compareAt}
            hint={t.fields.compareAtHint}
          />
          <TextField
            name="lowStockThreshold"
            label={t.fields.threshold}
            hint={t.fields.thresholdHint}
            inputMode="numeric"
            autoComplete="off"
            required
          />
        </div>
      </FieldCard>
    </div>
  );
}
