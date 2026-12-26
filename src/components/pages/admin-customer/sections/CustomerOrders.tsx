import { orderColumns } from "@/components/shared/admin/orders/order-columns";
import { OrderRowCard } from "@/components/shared/admin/orders/OrderRowCard";
import { AdminList, ListEmpty } from "@/components/shared/admin/list";
import { Button } from "@/components/ui/button";
import { displayOrderRows } from "@/lib/admin/orders/display-order-rows";
import { ordersHref } from "@/lib/admin/orders/orders-href";
import { toLocalPhone } from "@/lib/auth/to-bd-phone";
import type { CustomerSectionProps } from "@/types/components/pages/admin-customer";

// The last ten orders, and a link to all of them.
export function CustomerOrders({ customer, admin, t }: CustomerSectionProps) {
  return (
    <section aria-labelledby="customer-orders" className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="customer-orders" className="text-sm font-semibold">
          {t.orders}
        </h2>
        <Button
          href={ordersHref({ q: toLocalPhone(customer.phone) })}
          prefetch={false}
          variant="link"
          size="sm"
        >
          {t.allOrders}
        </Button>
      </div>
      <AdminList
        caption={t.orders}
        rows={displayOrderRows(customer.recentOrders, admin.today)}
        columns={orderColumns(admin).filter(({ id }) => id !== "customer")}
        card={(row) => <OrderRowCard row={row} t={admin} />}
        rowId={(row) => row.id}
        rowName={(row) => row.number}
        empty={<ListEmpty text={admin.list.noResults} />}
        t={admin.list}
      />
    </section>
  );
}
