import { AddPayment } from "./AddPayment";
import { PaymentLines } from "./PaymentLines";
import { Facts, Panel } from "@/components/shared/admin";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { formatMoney } from "@/lib/money/format-money";
import { fill } from "@/lib/text/fill";
import type { OrderBillingProps } from "@/types/components/pages/admin-order-billing";

const CLOSED = ["cancelled", "returned"];

// The order's money: invoice, what was paid, what the courier collects, and each payment.
export async function OrderBilling(props: OrderBillingProps) {
  const { order, billing, canAdd, canReverse, admin } = props;
  const t = await getDictionary("adminBilling");
  const o = t.order;
  const { invoiceNumber, paid, toCollect, vat, payments } = billing;
  const open = toCollect.amount;
  const actions = {
    orderId: order.id,
    version: order.version,
    t,
    ui: uiText(admin),
  };
  return (
    <Panel id="order-billing" title={o.heading}>
      <div className="flex flex-col items-start gap-5 p-5">
        <Facts
          className="w-full max-w-md"
          items={[
            { label: o.invoice, value: invoiceNumber ?? o.noInvoice },
            { label: o.paid, value: formatMoney(paid.amount) },
            { label: o.toCollect, value: formatMoney(open) },
            ...(vat
              ? [
                  {
                    label: fill(o.vat, { percent: String(vat.percent) }),
                    value: formatMoney(vat.amount.amount),
                  },
                ]
              : []),
          ]}
        />
        <PaymentLines
          payments={payments}
          canReverse={canReverse}
          {...actions}
        />
        {canAdd && open > 0 && !CLOSED.includes(order.status.delivery) ? (
          <AddPayment open={open} {...actions} />
        ) : null}
      </div>
    </Panel>
  );
}
