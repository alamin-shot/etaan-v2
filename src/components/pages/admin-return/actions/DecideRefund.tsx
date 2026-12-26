"use client";

import { TextStep } from "./TextStep";
import { ConfirmAction } from "@/components/shared/admin/editor";
import { formatMoney } from "@/lib/money/format-money";
import { fill } from "@/lib/text/fill";
import type { ReturnActionsProps } from "@/types/components/pages/admin-return";

const service = () => import("@/services/admin/returns");

// Owner or Admin: yes, or no with a reason (D-310 Q6).
export function DecideRefund({ item, t, ui }: ReturnActionsProps) {
  const { id, version, refund } = item;
  const r = t.refund;
  const amount = formatMoney(refund?.amount.amount ?? 0);
  const decide = async (approve: boolean, reason: string) =>
    (await service()).decideRefund(id, { approve, reason, version });
  return (
    <div className="flex flex-wrap gap-3">
      <ConfirmAction
        label={r.approve}
        title={fill(r.approveTitle, { amount })}
        message={r.approveMessage}
        variant="primary"
        work={() => decide(true, "")}
        problems={t.problems}
        ui={ui}
      />
      <TextStep
        label={r.reject}
        title={fill(r.rejectTitle, { amount })}
        field={r.rejectReason}
        danger
        work={(text) => decide(false, text)}
        t={t}
        ui={ui}
      />
    </div>
  );
}
