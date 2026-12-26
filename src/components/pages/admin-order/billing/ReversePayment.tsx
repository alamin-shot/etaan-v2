"use client";

import { TextDialog } from "@/components/shared/admin/editor/TextDialog";
import { BILLING_LIMITS } from "@/constants/admin/billing";
import { formatMoney } from "@/lib/money/format-money";
import { fill } from "@/lib/text/fill";
import type { ReversePaymentProps } from "@/types/components/pages/admin-order-billing";

const service = () => import("@/services/admin/billing");

// Takes a wrong payment back with an opposite entry.
export function ReversePayment(props: ReversePaymentProps) {
  const { orderId, version, payment, t, ui } = props;
  const o = t.order;
  return (
    <TextDialog
      label={o.reverse}
      labelNamed={fill(o.reverseNamed, {
        amount: formatMoney(payment.amount.amount),
      })}
      variant="ghost"
      title={o.reverseTitle}
      intro={o.reverseText}
      submit={o.reverse}
      field={o.reason}
      max={BILLING_LIMITS.reason}
      required={t.errors.reason}
      problems={t.problems}
      work={async (reason, key) =>
        (await service()).reversePayment(
          orderId,
          payment.id,
          { reason, version },
          key,
        )
      }
      ui={ui}
    />
  );
}
