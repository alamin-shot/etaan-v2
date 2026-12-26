import type { ReactNode } from "react";

import type { AdminMessages } from "@/types/forms/admin";
import type { AdminNavItem } from "@/types/admin/nav";
import type { PaletteItem, PaletteSearchState } from "@/types/admin/palette";
import type { StaffTime } from "@/types/admin/staff-time";
import type { AdminIconName } from "@/types/components/shared/admin-icon";
import type {
  AuditEntry,
  OverviewKpi,
  RevenuePoint,
} from "@/types/api/admin/overview";

export type AdminOverviewText = AdminMessages["overview"];

export type ShortTimeProps = { time: StaffTime };

export type AdminErrorViewProps = { onRetry: () => void };

export type StatTileProps = {
  label: string;
  value: string;
  icon: AdminIconName;
  /** The figure's own colour (icon tile and glow); never carries meaning alone. */
  tone: "accent" | "info" | "violet" | "danger" | "success";
  children?: ReactNode;
};

/** Counts that link to the list they counted; `current` = the list being shown. */
export type StatLinksProps = {
  cards: readonly (Pick<StatTileProps, "label" | "icon" | "tone"> & {
    count: number;
    href: `/admin/${string}`;
  })[];
  current: string;
};

export type StatCardProps = Pick<StatTileProps, "label" | "icon" | "tone"> & {
  kpi: OverviewKpi;
  t: AdminOverviewText;
};

/** The history of one product or order. */
export type ItemHistoryProps = { entityId: string };

export type AuditTimelineProps = {
  entries: AuditEntry[];
  /** Shown when there are no entries. */
  empty: string;
  t: AdminMessages;
};

export type IdleWarningProps = { t: AdminMessages["idle"]; closeLabel: string };

export type CommandPaletteProps = {
  t: AdminMessages;
  items: readonly AdminNavItem[];
  closeLabel: string;
};

export type PaletteResultsProps = {
  t: AdminMessages;
  listId: string;
  items: readonly PaletteItem[];
  status: PaletteSearchState["status"];
  activeIndex: number;
  optionId: (index: number) => string;
  onPick: (item: PaletteItem) => void;
  query: string;
};

export type PaletteRowProps = {
  item: PaletteItem;
  id: string;
  active: boolean;
  onPick: (item: PaletteItem) => void;
};

export type ChartTableProps = {
  points: RevenuePoint[];
  t: AdminOverviewText;
};
