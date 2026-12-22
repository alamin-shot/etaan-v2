import "server-only";

import { cache } from "react";

import { staffData } from "@/lib/admin/staff-data";
import { orderCountsSchema } from "@/validations/api/admin/order-schemas";

// Order counts for the sidebar, read once per page request (the menu renders twice: desktop and
// phone).
export const getOrderCounts = cache(() =>
  staffData({ method: "GET", path: "/admin/orders/counts" }, orderCountsSchema),
);
