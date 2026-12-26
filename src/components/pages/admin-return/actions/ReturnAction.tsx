"use client";

import { AskRefund } from "./AskRefund";
import { DecideRefund } from "./DecideRefund";
import { ReceiveReturn } from "./ReceiveReturn";
import { TextStep } from "./TextStep";
import { ConfirmAction } from "@/components/shared/admin/editor";
import { formatMoney } from "@/lib/money/format-money";
import { fill } from "@/lib/text/fill";
import type { ReturnActionProps } from "@/types/components/pages/admin-return";

const service = () => import("@/services/admin/returns");

// One step of the case → its button and dialog.
export function ReturnAction({ step, ...props }: ReturnActionProps) {
  const { item, t, ui } = props;
  const { id, version, number, refund } = item;
  switch (step) {
    case "receive":
      return <ReceiveReturn {...props} />;
    case "refund":
      return <AskRefund {...props} />;
    case "decide":
      return <DecideRefund {...props} />;
    case "exchange":
      return (
        <ConfirmAction
          label={t.exchange.label}
          title={fill(t.exchange.title, { number })}
          message={t.exchange.message}
          variant="primary"
          work={async (key) =>
            (await service()).createExchange(id, version, key)
          }
          problems={t.problems}
          ui={ui}
        />
      );
    case "paid":
      return (
        <TextStep
          label={t.refund.paid}
          title={fill(t.refund.paidTitle, {
            amount: formatMoney(refund?.amount.amount ?? 0),
          })}
          field={t.refund.reference}
          variant="primary"
          work={async (text, key) =>
            (await service()).recordRefund(id, text, version, key)
          }
          t={t}
          ui={ui}
        />
      );
    case "cancel":
      return (
        <TextStep
          label={t.cancel.label}
          title={fill(t.cancel.title, { number })}
          field={t.cancel.reason}
          danger
          work={async (text) =>
            (await service()).cancelReturn(id, text, version)
          }
          t={t}
          ui={ui}
        />
      );
  }
}
