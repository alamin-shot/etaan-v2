"use client";

import { useForm } from "react-hook-form";

import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { loadCancelSchema } from "@/lib/admin/schema-loaders";
import type { AdminOrderText } from "@/types/components/pages/admin-order";
import type { CancelFormValues } from "@/types/forms/admin-order";
import type {
  CancelFormApi,
  OrderActionsState,
} from "@/types/hooks/admin-orders";

// The reason for cancelling an order.
export function useCancelForm(
  move: OrderActionsState["move"],
  t: AdminOrderText["errors"],
): CancelFormApi {
  const resolver = useLazyZodResolver(loadCancelSchema, t);
  const form = useForm<CancelFormValues>({
    resolver,
    defaultValues: { reason: "" },
  });
  return {
    form,
    onSubmit: ({ reason }) => move({ to: "cancelled", reason }),
  };
}
