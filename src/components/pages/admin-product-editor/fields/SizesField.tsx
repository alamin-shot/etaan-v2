"use client";

import { Panel } from "@/components/shared/admin/Panel";
import { Checkbox } from "@/components/ui/checkbox";
import { useSizesField } from "@/hooks/admin/products/use-sizes-field";
import type { SizesFieldProps } from "@/types/components/pages/admin-product-editor";

// Tick the sizes of the category's size set this product comes in (at least one).
export function SizesField({ sizes, t }: SizesFieldProps) {
  const field = useSizesField(sizes);
  return (
    <Panel
      id="editor-sizes"
      title={t.fields.sizes}
      description={t.fields.sizesHint}
    >
      {sizes.length === 0 ? (
        <p className="px-5 pt-4 text-sm text-fg-muted">{t.guide.noSizes}</p>
      ) : null}
      <div
        role="group"
        aria-labelledby="editor-sizes"
        className="flex flex-wrap gap-x-6 px-5 py-3"
      >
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
        <p role="alert" className="px-5 pb-4 text-xs text-danger">
          {field.error}
        </p>
      ) : null}
    </Panel>
  );
}
