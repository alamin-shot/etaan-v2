"use client";

import { useDialogForm } from "@/hooks/admin/common/use-dialog-form";
import { loadOrderLabelsSchema } from "@/lib/admin/form-loaders/order-desk";
import type { OrderLabelsFormProps } from "@/types/components/pages/admin-order-panels";

const service = () => import("@/services/admin/order-desk");

// Which labels an order has and who handles it.
export function useOrderLabels(props: OrderLabelsFormProps) {
  const { order, tags: choices, t, ui } = props;
  return useDialogForm({
    loadSchema: loadOrderLabelsSchema,
    messages: null,
    values: {
      tags: Object.fromEntries(
        choices.map(({ value }) => [
          value,
          order.tags?.includes(value) ?? false,
        ]),
      ),
      assigneeId: order.assignee?.id ?? "",
    },
    problems: t.problems,
    ui,
    save: async ({ tags, assigneeId }) =>
      (await service()).updateOrderLabels(order.id, {
        tags: choices.map(({ value }) => value).filter((tag) => tags[tag]),
        assigneeId: assigneeId || null,
        version: order.version,
      }),
  });
}
