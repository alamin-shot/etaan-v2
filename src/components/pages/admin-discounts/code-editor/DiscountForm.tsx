"use client";

import { DiscountRules } from "./DiscountRules";
import { DiscountTimes } from "./DiscountTimes";
import { DiscountValue } from "./DiscountValue";
import { EditorForm } from "@/components/shared/admin/editor";
import { useDiscountForm } from "@/hooks/admin/discounts/use-discount-form";
import type { DiscountFormProps } from "@/types/components/pages/admin-discount";

// The code's form. After its first use, what it gives can't change any more.
export function DiscountForm(props: DiscountFormProps) {
  const { saved, canSave, calendar, t, ui } = props;
  const editor = useDiscountForm(props);
  const locked = (saved?.used ?? 0) > 0;
  return (
    <EditorForm
      editor={editor}
      isNew={!saved}
      again
      canSave={canSave}
      draft={{
        name: `discount-${saved?.id ?? "new"}`,
        version: saved?.version ?? 0,
      }}
      info={locked ? t.locked : null}
      ui={ui}
    >
      <DiscountValue locked={locked} calendar={calendar} t={t} />
      <DiscountRules calendar={calendar} t={t} />
      <DiscountTimes calendar={calendar} t={t} />
    </EditorForm>
  );
}
