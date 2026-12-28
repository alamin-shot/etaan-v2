import { REPORT_DAYS } from "@/constants/admin/reports";
import { addDays } from "@/lib/date/iso-date";
import type { ReportPeriod, ReportQuery } from "@/types/api/admin/reports";

// Which days a report covers: the last 30 unless staff chose others; never the future, never more than
// 366 days, and a start after the end is turned around.
export function reportPeriod(query: ReportQuery, today: string): ReportPeriod {
  const { kind, category, product } = query;
  const end = query.to && query.to < today ? query.to : today;
  const start = query.from ?? addDays(end, 1 - REPORT_DAYS.default);
  const [from, last] = start <= end ? [start, end] : [end, start];
  const to = last < today ? last : today;
  const earliest = addDays(to, 1 - REPORT_DAYS.max);
  return {
    kind,
    from: from < earliest ? earliest : from,
    to,
    ...(kind === "stock" && { category, product }),
  };
}
