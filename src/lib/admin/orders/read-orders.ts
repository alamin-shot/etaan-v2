import "server-only";

import { PRINT_READS_AT_ONCE } from "@/constants/admin/orders";
import { staffData } from "@/lib/admin/staff-data";
import { adminOrderSchema } from "@/validations/api/admin/order-schemas";
import type { AdminOrder } from "@/types/api/admin/orders";

const read = (id: string) =>
  staffData({ method: "GET", path: `/admin/orders/${id}` }, adminOrderSchema);

// Several whole orders, in the order asked for. Unknown ones are left out; any other problem stops
// the page, so nobody prints an incomplete pile without knowing.
export async function readOrders(ids: readonly string[]) {
  const orders: AdminOrder[] = [];
  for (let start = 0; start < ids.length; start += PRINT_READS_AT_ONCE) {
    const group = ids.slice(start, start + PRINT_READS_AT_ONCE);
    for (const result of await Promise.all(group.map(read))) {
      if (result.ok) orders.push(result.data);
      else if (result.error.status !== 404)
        throw new Error(`Orders failed: ${result.error.code}`);
    }
  }
  return orders;
}
