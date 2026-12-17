import type {
  KPI_FORMATS,
  OVERVIEW_KPIS,
  OVERVIEW_RANGES,
} from "@/constants/admin/overview";

export type OverviewRange = (typeof OVERVIEW_RANGES)[number];
export type OverviewKpiKey = (typeof OVERVIEW_KPIS)[number];
export type KpiFormat = (typeof KPI_FORMATS)[number];

export type OverviewRangeInput = {
  range: OverviewRange;
  from?: string;
  to?: string;
};

export type DatePeriod = { from: string; to: string };

export type OverviewPeriods = {
  current: DatePeriod;
  previous: DatePeriod;
  days: number;
};
