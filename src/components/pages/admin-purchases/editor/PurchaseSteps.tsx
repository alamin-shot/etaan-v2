"use client";

import { ConfirmAction } from "@/components/shared/admin/editor/ConfirmAction";
import { fill } from "@/lib/text/fill";
import type { PurchaseStepsProps } from "@/types/components/pages/admin-purchases";

const service = () => import("@/services/admin/purchasing");

// The goods arrived, or they never will. Both work on the saved purchase.
export function PurchaseSteps({ purchase, t, ui }: PurchaseStepsProps) {
  const { id, version, pieces } = purchase;
  const common = { problems: t.problems, ui, size: "sm" as const };
  return (
    <div className="flex flex-wrap gap-3">
      <ConfirmAction
        {...common}
        variant="ghost"
        label={t.cancel.action}
        title={t.cancel.title}
        message={t.cancel.message}
        work={async (key) =>
          (await service()).movePurchase(id, "cancel", version, key)
        }
      />
      <ConfirmAction
        {...common}
        variant="primary"
        label={t.receive.action}
        title={t.receive.title}
        message={fill(t.receive.message, { count: pieces })}
        work={async (key) =>
          (await service()).movePurchase(id, "receive", version, key)
        }
      />
    </div>
  );
}
