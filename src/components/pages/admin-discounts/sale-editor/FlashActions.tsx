"use client";

import { ConfirmAction } from "@/components/shared/admin/editor";
import { useGoTo } from "@/hooks/admin/common/use-go-to";
import { flashSalesHref } from "@/lib/admin/discounts/discounts-href";
import type { FlashActionsProps } from "@/types/components/pages/admin-flash-sale";

const service = () => import("@/services/admin/flash-sales");

// End a running sale now, or delete one that hasn't started.
export function FlashActions({ saved, can, t, ui }: FlashActionsProps) {
  const { id, status } = saved;
  const toList = useGoTo(flashSalesHref());
  const { sales: s, problems } = t;
  const common = { problems, ui };
  if (status === "active" && can.edit) {
    return (
      <div>
        <ConfirmAction
          {...s.end}
          variant="danger"
          work={async () => (await service()).endFlashSale(id)}
          {...common}
        />
      </div>
    );
  }
  if (status === "scheduled" && can.delete) {
    return (
      <div>
        <ConfirmAction
          {...s.delete}
          variant="danger"
          work={async () => (await service()).deleteFlashSale(id)}
          onDone={toList}
          {...common}
        />
      </div>
    );
  }
  return null;
}
