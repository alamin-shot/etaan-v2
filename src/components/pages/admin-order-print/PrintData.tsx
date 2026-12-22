import { notFound } from "next/navigation";

import { PrintButton } from "./PrintButton";
import { PrintSheet } from "./sections/PrintSheet";
import { Button } from "@/components/ui/button";
import { orderHref, orderPrintHref } from "@/lib/admin/orders/orders-href";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { adminOrderSchema } from "@/validations/api/admin/order-schemas";
import type { OrderPrintViewProps } from "@/types/components/pages/admin-order-print";

// The invoice or packing slip of one order (plan 22 §4.8), for roles that work on orders.
export async function PrintData({ params, kind }: OrderPrintViewProps) {
  const { id } = await params;
  const [, { print: t }, result] = await Promise.all([
    requirePermission("orders.edit", orderPrintHref(id, kind)),
    getDictionary("admin"),
    staffData({ method: "GET", path: `/admin/orders/${id}` }, adminOrderSchema),
  ]);
  if (!result.ok && result.error.status === 404) notFound();
  if (!result.ok) throw new Error(`Order failed: ${result.error.code}`);
  return (
    <>
      <div className="flex justify-between gap-3 print:hidden">
        <Button href={orderHref(id)} prefetch={false} variant="ghost" size="sm">
          {t.back}
        </Button>
        <PrintButton label={t.print} />
      </div>
      <PrintSheet order={result.data} kind={kind} t={t} />
    </>
  );
}
