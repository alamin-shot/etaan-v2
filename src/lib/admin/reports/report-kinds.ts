import "server-only";

import { PROFIT_REPORTS, REPORT_KINDS } from "@/constants/admin/reports";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import type { ReportKind } from "@/types/api/admin/reports";

export const isProfitReport = (kind: ReportKind) =>
  PROFIT_REPORTS.some((one) => one === kind);

// The reports this person can open: profit only for Owner and Admin (D-319 Q7).
export const reportKinds = (permissions: readonly string[]) =>
  isModuleOn("purchasing") && permissions.includes("products.cost")
    ? REPORT_KINDS
    : REPORT_KINDS.filter((kind) => !isProfitReport(kind));
