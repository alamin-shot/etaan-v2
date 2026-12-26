"use client";

import { DateTimeField } from "@/components/shared/form";
import { useIsDraft } from "@/hooks/admin/products/use-is-draft";
import type { PublishAtProps } from "@/types/components/pages/admin-product-basics";

// When a draft goes live by itself; nothing for other products.
export function PublishAt({ calendar, t }: PublishAtProps) {
  if (!useIsDraft()) return null;
  return (
    <DateTimeField
      name="publishAt"
      label={t.label}
      hint={t.hint}
      placeholder={t.date}
      timeLabel={t.time}
      clear={t.clear}
      calendar={calendar}
    />
  );
}
