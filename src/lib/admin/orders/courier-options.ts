import "server-only";

import { COURIERS } from "@/constants/orders/order-status";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { staffData } from "@/lib/admin/staff-data";
import { courierName } from "@/lib/orders/courier-name";
import { courierListSchema } from "@/validations/api/admin/courier-schemas";
import type { FilterOption } from "@/types/components/shared/admin-filters";
import type { AdminMessages } from "@/types/forms/admin";

// Who can carry a parcel: the shop's own list once the delivery part is on (`all`: also those not in
// use, for filters), else the five we know. The same five when the list can't be read: shipping goes on.
export async function courierOptions(
  t: AdminMessages,
  all = false,
): Promise<FilterOption[]> {
  if (isModuleOn("delivery")) {
    const result = await staffData(
      { method: "GET", path: "/admin/couriers" },
      courierListSchema,
    );
    if (result.ok)
      return result.data.items
        .filter(({ active }) => active || all)
        .map(({ id, name }) => ({ value: id, label: name }));
  }
  return COURIERS.map((courier) => ({
    value: courier,
    label: courierName({ courier }, t.order.ship.otherCourier),
  }));
}
