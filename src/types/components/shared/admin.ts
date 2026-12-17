import type { AdminMessages } from "@/types/forms/admin";
import type { AdminNavItem } from "@/types/admin/nav";
import type {
  AuditEntry,
  OverviewKpi,
  RevenuePoint,
} from "@/types/api/admin/overview";

export type AdminOverviewText = AdminMessages["overview"];

export type AdminErrorViewProps = { onRetry: () => void };

export type StatCardProps = {
  label: string;
  kpi: OverviewKpi;
  t: AdminOverviewText;
};

export type AuditTimelineProps = { entries: AuditEntry[]; t: AdminMessages };

export type IdleWarningProps = { t: AdminMessages["idle"]; closeLabel: string };

export type CommandPaletteProps = {
  t: AdminMessages;
  items: readonly AdminNavItem[];
  closeLabel: string;
};

export type PaletteResultsProps = {
  t: AdminMessages;
  listId: string;
  items: readonly AdminNavItem[];
  activeIndex: number;
  optionId: (index: number) => string;
  onPick: (item: AdminNavItem) => void;
  query: string;
};

export type LineChartProps = {
  points: RevenuePoint[];
  /** Accessible name of the chart; the table next to it carries the numbers. */
  label: string;
  legend: { current: string; previous: string };
};

export type ChartTableProps = {
  points: RevenuePoint[];
  t: AdminOverviewText;
};
