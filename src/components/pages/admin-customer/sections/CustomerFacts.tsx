import { AddressBlock } from "@/components/features/orders";
import { Facts, Panel } from "@/components/shared/admin";
import { ContactButtons } from "@/components/shared/admin/contact";
import { toLocalPhone } from "@/lib/auth/to-bd-phone";
import { formatLongDate } from "@/lib/date/format-long-date";
import { formatMoney } from "@/lib/money/format-money";
import type { CustomerSectionProps } from "@/types/components/pages/admin-customer";

// The numbers, how to reach the customer, and where parcels went.
export function CustomerFacts({ customer, admin, t }: CustomerSectionProps) {
  const f = t.facts;
  const day = (iso: string | null) => (iso ? formatLongDate(iso) : t.noOrders);
  const { name, phone, email, addresses } = customer;
  return (
    <>
      <Panel id="customer-facts" title={f.heading}>
        <Facts
          className="p-5"
          items={[
            { label: f.orders, value: customer.orders },
            { label: f.spent, value: formatMoney(customer.spent.amount) },
            { label: f.refused, value: customer.refused },
            { label: f.first, value: day(customer.firstOrderAt) },
            { label: f.last, value: day(customer.lastOrderAt) },
            ...(email ? [{ label: f.email, value: email }] : []),
          ]}
        />
      </Panel>
      <Panel
        id="customer-contact"
        title={t.contact}
        description={toLocalPhone(phone)}
      >
        <div className="flex flex-col gap-5 p-5">
          <ContactButtons name={name} phone={phone} t={admin.contactButtons} />
          {addresses.length ? (
            <div className="flex flex-col gap-3">
              <h3 className="text-xs text-fg-muted">{t.addresses}</h3>
              {addresses.map((address) => (
                <AddressBlock
                  key={`${address.street}|${address.area}`}
                  address={address}
                />
              ))}
            </div>
          ) : null}
        </div>
      </Panel>
    </>
  );
}
