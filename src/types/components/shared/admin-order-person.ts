import type { AdminOrder } from "@/types/api/admin/orders";
import type { AdminMessages } from "@/types/forms/admin";

export type OrderPersonProps = {
  address: AdminOrder["address"];
  t: AdminMessages["contactButtons"];
};
