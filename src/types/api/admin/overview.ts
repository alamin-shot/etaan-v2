import type { z } from "zod";

import type {
  activityQuerySchema,
  auditEntrySchema,
  auditListSchema,
  auditQuerySchema,
} from "@/validations/api/admin/audit-schemas";
import type {
  overviewQuerySchema,
  overviewSchema,
} from "@/validations/api/admin/overview-schemas";

export type AuditEntry = z.infer<typeof auditEntrySchema>;
export type AuditList = z.infer<typeof auditListSchema>;
export type ActivityQuery = z.output<typeof activityQuerySchema>;
export type AuditQuery = z.infer<typeof auditQuerySchema>;
export type OverviewQuery = z.infer<typeof overviewQuerySchema>;
export type Overview = z.infer<typeof overviewSchema>;
export type OverviewKpi = Overview["kpis"][number];
export type RevenuePoint = Overview["revenue"][number];
