import type { z } from "zod";

import type { REPORT_COLUMNS, REPORT_KINDS } from "@/constants/admin/reports";
import type {
  reportQuerySchema,
  reportSchema,
} from "@/validations/api/admin/report-schemas";

export type ReportKind = (typeof REPORT_KINDS)[number];
export type ReportColumn = (typeof REPORT_COLUMNS)[ReportKind][number];
export type ReportQuery = z.output<typeof reportQuerySchema>;
export type Report = z.infer<typeof reportSchema>;
export type ReportRow = Report["rows"][number];
/** Both days are set and inside the limits. */
export type ReportPeriod = {
  kind: ReportKind;
  from: string;
  to: string;
  /** Only for the stock report. */
  category?: string;
  product?: string;
};
