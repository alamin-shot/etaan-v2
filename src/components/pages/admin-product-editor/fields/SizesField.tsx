"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { useSizesField } from "@/hooks/admin/products/use-sizes-field";
import type { SizesFieldProps } from "@/types/components/pages/admin-product-editor";

// Tick the sizes of the category's size set this product comes in (at least one).
export function SizesField({ sizes, t }: SizesFieldProps) {
  const field = useSizesField(sizes);
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="text-sm font-medium">{t.fields.sizes}</legend>
      <p className="text-xs text-fg-muted">{t.fields.sizesHint}</p>
      <div className="flex flex-wrap gap-x-6">
        {sizes.map((size) => (
          <Checkbox
            key={size}
            label={size}
            checked={field.isOn(size)}
            onChange={() => field.toggle(size)}
          />
        ))}
      </div>
      {field.error ? (
        <p role="alert" className="text-xs text-danger">
          {field.error}
        </p>
      ) : null}
    </fieldset>
  );
}
