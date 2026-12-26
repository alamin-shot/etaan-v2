import { Panel } from "@/components/shared/admin";
import { ContactButtons } from "@/components/shared/admin/contact";
import { Button } from "@/components/ui/button";
import { orderHref } from "@/lib/admin/orders/orders-href";
import { toLocalPhone } from "@/lib/auth/to-bd-phone";
import { fill } from "@/lib/text/fill";
import type { ReturnSectionProps } from "@/types/components/pages/admin-return";

// Who sent it back, the note, and the way to the order.
export function ReturnInfo({ item, admin, t }: ReturnSectionProps) {
  const { customer, note, orderId, orderNumber } = item;
  const d = t.detail;
  return (
    <Panel
      id="return-customer"
      title={d.customer}
      description={`${customer.name}, ${toLocalPhone(customer.phone)}`}
    >
      <div className="flex flex-col items-start gap-4 p-5 text-sm">
        <ContactButtons
          name={customer.name}
          phone={customer.phone}
          t={admin.contactButtons}
        />
        <Button
          href={orderHref(orderId)}
          prefetch={false}
          variant="link"
          size="sm"
        >
          {fill(d.openOrder, { number: orderNumber })}
        </Button>
        {note ? (
          <div>
            <h3 className="text-xs text-fg-muted">{d.note}</h3>
            <p className="break-words whitespace-pre-line">{note}</p>
          </div>
        ) : null}
      </div>
    </Panel>
  );
}
