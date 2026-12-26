"use client";

import { useDialogForm } from "@/hooks/admin/common/use-dialog-form";
import { loadCostFormSchema } from "@/lib/admin/form-loaders/purchasing";
import type { ProductCostFormProps } from "@/types/components/pages/admin-stock-tools";

const service = () => import("@/services/admin/purchasing");

// What one piece costs the shop.
export function useProductCost({
  productId,
  cost,
  t,
  ui,
}: ProductCostFormProps) {
  return useDialogForm({
    loadSchema: loadCostFormSchema,
    messages: t.errors,
    values: { cost },
    problems: t.problems,
    ui,
    save: async (values) =>
      (await service()).saveProductCost(productId, values.cost ?? 0),
  });
}
