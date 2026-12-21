import type { RevenuePoint } from "@/types/api/admin/overview";

export type AreaChartProps = {
  points: RevenuePoint[];
  /** Accessible name; the table next to the chart carries the numbers. */
  label: string;
  legend: { current: string; previous: string };
};

/** A point ready to draw: positions in percent of the plot, texts already formatted. */
export type ChartPoint = {
  date: string;
  dateText: string;
  currentText: string;
  previousText: string;
  x: number;
  y: number;
  yPrevious: number;
};

export type ChartTick = { at: number; text: string };

export type ChartModel = {
  points: ChartPoint[];
  yTicks: ChartTick[];
  xTicks: ChartTick[];
  /** SVG paths in a 100 × 100 box. */
  paths: { area: string; current: string; previous: string };
};

export type ChartPlotProps = Pick<ChartModel, "yTicks" | "paths">;

export type ChartCursorProps = {
  points: ChartPoint[];
  label: string;
  legend: AreaChartProps["legend"];
};

export type ChartTooltipProps = {
  point: ChartPoint;
  legend: AreaChartProps["legend"];
  /** Which side of the line it opens on, so it stays inside the plot. */
  side: "start" | "end";
};

export type ChartDotsProps = Pick<ChartTooltipProps, "point">;
