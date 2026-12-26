import type {
  KPI_FORMATS,
  OVERVIEW_CARDS,
  OVERVIEW_KPIS,
  OVERVIEW_RANGES,
} from "@/constants/admin/overview";

import type { ToolsText } from "@/types/admin/items";

export type OverviewRange = (typeof OVERVIEW_RANGES)[number];
export type OverviewCard = (typeof OVERVIEW_CARDS)[number];
export type OverviewKpiKey = (typeof OVERVIEW_KPIS)[number];
export type KpiFormat = (typeof KPI_FORMATS)[number];

export type OverviewRangeInput = {
  range: OverviewRange;
  from?: string;
  to?: string;
};

/** One thing a new shop needs before the first customers come (plan 26 E). */
export type FirstStep = {
  id: keyof ToolsText["start"]["steps"];
  href: `/admin/${string}`;
  done: boolean;
};

export type DatePeriod = { from: string; to: string };

export type OverviewPeriods = {
  current: DatePeriod;
  previous: DatePeriod;
  days: number;
};
