import { OrderNewData } from "./OrderNewData";
import { EditorSkeleton, ModulePage } from "@/components/shared/admin";
import { ordersHref } from "@/lib/admin/orders/orders-href";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { OrderNewViewProps } from "@/types/components/pages/admin-order-desk";

// /admin/orders/new: an order taken by phone, message or in the shop.
export async function OrderNewView({ searchParams }: OrderNewViewProps) {
  const t = await getDictionary("adminOrderDesk");
  return (
    <ModulePage
      title={t.new}
      description={t.newDescription}
      back={{ href: ordersHref({}), label: t.back }}
      skeleton={<EditorSkeleton />}
    >
      <OrderNewData searchParams={searchParams} />
    </ModulePage>
  );
}
