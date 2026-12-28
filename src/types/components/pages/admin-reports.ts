import type { ReactNode } from "react";

import type {
  Report,
  ReportColumn,
  ReportKind,
  ReportPeriod,
  ReportRow,
} from "@/types/api/admin/reports";
import type { FilterOption } from "@/types/components/shared/admin-filters";
import type { AdminMessages } from "@/types/forms/admin";
import type { Messages } from "@/types/i18n/messages";
import type { RawSearchParams } from "@/types/params/listing";

export type ReportsText = Messages["adminReports"];

export type ReportsViewProps = { searchParams: Promise<RawSearchParams> };

export type ReportControlsProps = {
  period: ReportPeriod;
  /** The reports this person can open. */
  kinds: readonly ReportKind[];
  /** Only for the stock report. */
  categories: FilterOption[];
  canExport: boolean;
  admin: AdminMessages;
  t: ReportsText;
};

export type ReportTableProps = {
  report: Report;
  period: ReportPeriod;
  admin: AdminMessages;
  t: ReportsText;
};

export type StockReportNoteProps = Pick<
  ReportTableProps,
  "report" | "period" | "t"
>;

export type ReportCardProps = {
  row: ReportRow;
  name: ReactNode;
  columns: readonly ReportColumn[];
  t: ReportsText;
};
