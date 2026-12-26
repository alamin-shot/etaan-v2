import { PrintIntro } from "./PrintIntro";
import { PrintSheet } from "./sections/PrintSheet";
import { ordersPrintHref } from "@/lib/admin/orders/orders-href";
import { parsePrintIds } from "@/lib/admin/orders/parse-print-ids";
import { readOrders } from "@/lib/admin/orders/read-orders";
import { requirePermission } from "@/lib/admin/require-permission";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { OrdersPrintViewProps } from "@/types/components/pages/admin-order-print";

// The orders named in the URL, for roles that work on orders.
export async function OrdersPrintData({
  searchParams,
  kind,
}: OrdersPrintViewProps) {
  const ids = parsePrintIds((await searchParams).ids);
  await requirePermission("orders.edit", ordersPrintHref(ids, kind));
  const [{ print: t }, orders] = await Promise.all([
    getDictionary("admin"),
    readOrders(ids),
  ]);
  return (
    <>
      <PrintIntro
        title={kind === "invoice" ? t.invoices : t.slips}
        asked={ids.length}
        found={orders.length}
        t={t}
      />
      {orders.map((order) => (
        <PrintSheet key={order.id} order={order} kind={kind} many t={t} />
      ))}
    </>
  );
}
