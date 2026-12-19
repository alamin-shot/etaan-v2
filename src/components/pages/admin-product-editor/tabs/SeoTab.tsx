import { TextareaField, TextField } from "@/components/shared/form";
import { PRODUCT_LIMITS } from "@/constants/admin/products";
import { fill } from "@/lib/text/fill";
import type { SeoTabProps } from "@/types/components/pages/admin-product-editor";

// What search engines show (D-262). Empty = the name / description.
export function SeoTab({ choices, t }: SeoTabProps) {
  const f = t.fields;
  return (
    <div className="flex max-w-2xl flex-col gap-5">
      <TextField
        name="seoTitle"
        label={f.seoTitle}
        maxLength={PRODUCT_LIMITS.seoTitle}
        hint={fill(f.seoTitleHint, {
          count: choices.seoTitleCount,
          max: PRODUCT_LIMITS.seoTitle,
        })}
      />
      <TextareaField
        name="seoDescription"
        label={f.seoDescription}
        hint={f.seoDescriptionHint}
        rows={3}
        maxLength={PRODUCT_LIMITS.seoDescription}
        showCounter
      />
    </div>
  );
}
