"use client";

import { GooglePreview } from "./GooglePreview";
import { TextareaField, TextField } from "@/components/shared/form";
import { PAGE_SEO_LIMITS as MAX } from "@/constants/seo/page-seo";
import { useSeoFields } from "@/hooks/admin/seo/use-seo-fields";
import { fill } from "@/lib/text/fill";
import type { SeoFieldsProps } from "@/types/components/shared/admin-seo";

// Search title and description with counters and a live Google preview (L4, D-278). Used by
// page SEO and the category editor; the form owns the fields "seoTitle" and "seoDescription".
export function SeoFields({ url, labels, hints, t, ...input }: SeoFieldsProps) {
  const { titleCount, preview } = useSeoFields(input);
  const count = fill(t.count, { count: titleCount, max: MAX.title });
  return (
    <div className="flex flex-col gap-5">
      <TextField
        name="seoTitle"
        label={labels.title}
        maxLength={MAX.title}
        placeholder={input.defaults?.title}
        hint={`${hints.title} ${count}`}
      />
      <TextareaField
        name="seoDescription"
        label={labels.description}
        hint={hints.description}
        rows={3}
        maxLength={MAX.description}
        placeholder={input.defaults?.description}
        showCounter
      />
      <GooglePreview siteName={input.siteName} url={url} {...preview} t={t} />
    </div>
  );
}
