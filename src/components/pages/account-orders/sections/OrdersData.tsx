import { OrderRow } from "./OrderRow";
import { OrdersPager } from "./OrdersPager";
import { Button } from "@/components/ui/button";
import { getMyOrders } from "@/services/orders/get-my-orders";
import { pageQuerySchema } from "@/validations/api/orders/page-query-schema";
import type { OrdersDataProps } from "@/types/components/pages/account-orders";

// One page of the customer's orders, newest first.
export async function OrdersData({ searchParams, t }: OrdersDataProps) {
  const { page } = pageQuerySchema.parse(await searchParams);
  const { orders, pagination } = await getMyOrders(page, "/account/orders");
  if (orders.length === 0) {
    return (
      <>
        <p>{t.noOrders}</p>
        <Button href="/" variant="outline" className="self-start">
          {t.continueShopping}
        </Button>
      </>
    );
  }
  return (
    <div className="flex max-w-2xl flex-col gap-6">
      <ul className="flex flex-col divide-y divide-border border-y border-border">
        {orders.map((order) => (
          <OrderRow key={order.id} order={order} t={t} />
        ))}
      </ul>
      <OrdersPager pagination={pagination} t={t} />
    </div>
  );
}
