// Overview date ranges (D-250): Today / 7 days / 30 days / Custom, default 7 days.
export const OVERVIEW_RANGES = ["today", "7d", "30d", "custom"] as const;
export const DEFAULT_OVERVIEW_RANGE = "7d";

// The five KPIs (D-250), in display order.
export const OVERVIEW_KPIS = [
  "sales",
  "orders",
  "aov",
  "returnRate",
  "codDue",
] as const;

export const KPI_FORMATS = ["money", "count", "percent"] as const;

// Audit actions shown in "Recent activity" (D-150).
export const AUDIT_ACTIONS = [
  "created",
  "updated",
  "deleted",
  "changedStatus",
  "changedStock",
  "addedNote",
  // A move the order steps do not allow (plan 22 §4.6).
  "refusedStatus",
  "signedIn",
  "signedOut",
] as const;
