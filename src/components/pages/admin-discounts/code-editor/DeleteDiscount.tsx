"use client";

import { ConfirmAction } from "@/components/shared/admin/editor";
import { useGoTo } from "@/hooks/admin/common/use-go-to";
import { discountsHref } from "@/lib/admin/discounts/discounts-href";
import { fill } from "@/lib/text/fill";
import type { DeleteDiscountProps } from "@/types/components/pages/admin-discount";

const service = () => import("@/services/admin/discounts");

// Delete a code nobody used yet, then back to the list.
export function DeleteDiscount({ id, code, t, ui }: DeleteDiscountProps) {
  const toList = useGoTo(discountsHref({}));
  return (
    <ConfirmAction
      label={t.delete.label}
      title={fill(t.delete.title, { code })}
      message={t.delete.message}
      variant="danger"
      work={async () => (await service()).deleteDiscount(id)}
      onDone={toList}
      problems={t.problems}
      ui={ui}
    />
  );
}
