import { Facts, RowLink } from "@/components/shared/admin";
import { ContactButtons } from "@/components/shared/admin/contact";
import { CustomerMarks } from "@/components/shared/admin/customers/CustomerMarks";
import { Button } from "@/components/ui/button";
import { customerHref } from "@/lib/admin/customers/customers-href";
import { orderHref } from "@/lib/admin/orders/orders-href";
import { requireStaff } from "@/lib/admin/require-staff";
import { staffData } from "@/lib/admin/staff-data";
import { toLocalPhone } from "@/lib/auth/to-bd-phone";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { formatMoney } from "@/lib/money/format-money";
import { customerSchema } from "@/validations/api/admin/customer-schemas";
import type { PanelContentProps } from "@/types/components/shared/admin-side-panel";

// A customer beside the list: numbers, how to reach them, last orders and notes.
export async function CustomerPanel({ id, admin, t }: PanelContentProps) {
  const [, tCustomers, result] = await Promise.all([
    requireStaff(customerHref(id)),
    getDictionary("adminCustomers"),
    staffData(
      { method: "GET", path: `/admin/customers/${id}` },
      customerSchema,
    ),
  ]);
  if (!result.ok) return <p role="alert">{t.failed}</p>;
  const { name, phone, orders, spent, refused, ...customer } = result.data;
  const f = tCustomers.facts;
  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <p className="text-lg font-semibold">{name}</p>
        <CustomerMarks row={customer} t={tCustomers} />
        <p className="w-full text-sm text-fg-muted">{toLocalPhone(phone)}</p>
      </div>
      <ContactButtons name={name} phone={phone} t={admin.contactButtons} />
      <Facts
        items={[
          { label: f.orders, value: orders },
          { label: f.spent, value: formatMoney(spent.amount) },
          { label: f.refused, value: refused },
        ]}
      />
      <section className="flex flex-col gap-2 text-sm">
        <h3 className="font-semibold">{t.lastOrders}</h3>
        {customer.recentOrders.slice(0, 5).map((order) => (
          <p key={order.id} className="flex justify-between gap-3">
            <RowLink href={orderHref(order.id)}>{order.number}</RowLink>
            {formatMoney(order.total.amount)}
          </p>
        ))}
        {customer.recentOrders.length ? null : tCustomers.noOrders}
      </section>
      <section className="flex flex-col gap-2 text-sm">
        <h3 className="font-semibold">{t.notes}</h3>
        {customer.notes.slice(0, 3).map((note) => (
          <p key={note.id}>{note.text}</p>
        ))}
        {customer.notes.length ? null : t.none}
      </section>
      <Button href={customerHref(id)} prefetch={false} variant="outline">
        {t.full}
      </Button>
    </>
  );
}
