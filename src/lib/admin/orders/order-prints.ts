import "server-only";

import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { AdminMessages } from "@/types/forms/admin";
import type { OrderBulkPrint } from "@/types/hooks/admin-order-bulk";

// What can be printed for ticked orders besides packing slips: the parts that are on.
export async function orderPrints({
  orders: t,
}: AdminMessages): Promise<OrderBulkPrint[]> {
  const { label } = await getDictionary("adminDelivery");
  return [
    ...(isModuleOn("billing")
      ? [{ kind: "invoice" as const, label: t.printInvoices }]
      : []),
    ...(isModuleOn("delivery")
      ? [{ kind: "label" as const, label: label.print }]
      : []),
  ];
}
