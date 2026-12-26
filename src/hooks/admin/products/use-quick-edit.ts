"use client";

import { useForm } from "react-hook-form";

import { useAdminAction } from "@/hooks/admin/common/use-admin-action";
import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { loadQuickEditSchema } from "@/lib/admin/form-loaders/product-changes";
import type { QuickEditValues } from "@/types/forms/admin-product-changes";
import type {
  QuickEditInput,
  QuickEditState,
} from "@/types/hooks/admin-product-changes";

const service = () => import("@/services/admin/product-changes");

// Price, old price, status and category of one product, from the list.
export function useQuickEdit({
  row,
  onClose,
  t,
  ui,
}: QuickEditInput): QuickEditState {
  const action = useAdminAction({ problems: t.problems, ui });
  const form = useForm<QuickEditValues>({
    resolver: useLazyZodResolver(loadQuickEditSchema, t.errors),
    defaultValues: {
      price: row.price.amount,
      compareAtPrice: row.compareAtPrice?.amount ?? null,
      status: row.status,
      categoryId: row.category.id,
    },
  });
  return {
    form,
    action,
    onSubmit: (values) =>
      action.run(async () => {
        const version = row.version ?? 1;
        const price = values.price ?? 0;
        return (await service()).quickEdit(row.id, {
          ...values,
          price,
          version,
        });
      }, onClose),
  };
}
