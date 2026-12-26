import { ParcelLabel } from "./ParcelLabel";
import { PrintIntro } from "@/components/pages/admin-order-print/PrintIntro";
import { ordersPrintHref } from "@/lib/admin/orders/orders-href";
import { parsePrintIds } from "@/lib/admin/orders/parse-print-ids";
import { readOrders } from "@/lib/admin/orders/read-orders";
import { requirePermission } from "@/lib/admin/require-permission";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getStoreDetails } from "@/services/content/get-store-details";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

// The orders named in the URL, for roles that work on orders.
export async function LabelsPrintData({ searchParams }: SearchViewProps) {
  const ids = parsePrintIds((await searchParams).ids);
  await requirePermission("orders.edit", ordersPrintHref(ids, "label"));
  const [{ print }, { label: t }, orders, store] = await Promise.all([
    getDictionary("admin"),
    getDictionary("adminDelivery"),
    readOrders(ids),
    getStoreDetails(),
  ]);
  return (
    <>
      <PrintIntro
        title={t.heading}
        asked={ids.length}
        found={orders.length}
        t={print}
      />
      {orders.map((order) => (
        <ParcelLabel key={order.id} order={order} store={store} t={t} />
      ))}
    </>
  );
}
