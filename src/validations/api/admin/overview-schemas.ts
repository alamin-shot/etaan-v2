import { z } from "zod";

import { ORDER_SOURCES } from "@/constants/admin/order-desk";
import {
  KPI_FORMATS,
  OVERVIEW_KPIS,
  OVERVIEW_RANGES,
} from "@/constants/admin/overview";
import { DELIVERY_STATUSES } from "@/constants/orders/order-status";
import { adminOrderRowSchema } from "@/validations/api/admin/order-schemas";
import { auditEntrySchema } from "@/validations/api/admin/audit-schemas";

const isoDate = z.iso.date();

// GET /admin/overview?range&from&to (plan 16 §6). `from`/`to` only with range=custom.
export const overviewQuerySchema = z
  .object({
    range: z.enum(OVERVIEW_RANGES).default("7d"),
    from: isoDate.optional(),
    to: isoDate.optional(),
  })
  .refine((q) => q.range !== "custom" || (q.from && q.to && q.from <= q.to), {
    path: ["to"],
    message: "RANGE_INVALID",
  });

// Money values are integer poisha (D-029); percent is a number with one decimal.
const kpiSchema = z.object({
  key: z.enum(OVERVIEW_KPIS),
  format: z.enum(KPI_FORMATS),
  // Only the profit can be below 0.
  value: z.number(),
  previous: z.number(),
  count: z.int().nonnegative().optional(),
});

export const overviewSchema = z.object({
  period: z.object({ from: isoDate, to: isoDate }),
  kpis: z.array(kpiSchema),
  revenue: z.array(
    z.object({
      date: isoDate,
      value: z.int().nonnegative(),
      previous: z.int().nonnegative(),
    }),
  ),
  topProducts: z.array(
    z.object({ id: z.string(), name: z.string(), sold: z.int().nonnegative() }),
  ),
  // Orders placed in the period, by where they are now.
  ordersByStatus: z.array(
    z.object({
      status: z.enum(DELIVERY_STATUSES),
      count: z.int().nonnegative(),
    }),
  ),
  // BACKEND-ADMIN §18: where the orders came from, and which sizes sell. Missing until it has them.
  ordersBySource: z
    .array(
      z.object({
        source: z.enum(ORDER_SOURCES),
        count: z.int().nonnegative(),
      }),
    )
    .optional(),
  bestSizes: z
    .array(z.object({ size: z.string(), sold: z.int().nonnegative() }))
    .optional(),
  // The newest orders of all; null for a role that may not see orders.
  recentOrders: z.array(adminOrderRowSchema).nullable(),
  lowStock: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      left: z.int().nonnegative(),
      // The product's own low-stock limit (D-267), for the bar.
      threshold: z.int().positive(),
    }),
  ),
  recentActivity: z.array(auditEntrySchema),
});
