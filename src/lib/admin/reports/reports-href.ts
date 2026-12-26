import { listSearch } from "@/lib/admin/list/list-search";
import type { ReportQuery } from "@/types/api/admin/reports";

export const reportsHref = (query: Partial<ReportQuery>) =>
  `/admin/reports${listSearch(query, 1)}` as const;

export const reportExportHref = (query: Partial<ReportQuery>) =>
  `/admin/reports/export${listSearch(query, 1)}` as const;
