import { scaleLinear } from "d3-scale";
import { area, line } from "d3-shape";

import { formatAxisMoney } from "@/lib/admin/charts/format-axis-money";
import { formatIsoDate } from "@/lib/date/format-date";
import { formatMoney } from "@/lib/money/format-money";
import type { RevenuePoint } from "@/types/api/admin/overview";
import type {
  ChartModel,
  ChartPoint,
} from "@/types/components/shared/admin-chart";

const X_LABELS = 5;
const day = (iso: string) =>
  formatIsoDate(iso, { day: "numeric", month: "short" });
const taka = (poisha: number) => formatMoney(Math.round(poisha / 100) * 100);
const round = (value: number) => Math.round(value * 100) / 100;

// Everything the revenue chart draws, worked out on the server with d3-scale + d3-shape (D-253):
// positions in percent, so the browser needs no chart code and no measuring.
export function chartModel(points: RevenuePoint[]): ChartModel {
  const top = Math.max(100, ...points.flatMap((p) => [p.value, p.previous]));
  const scale = scaleLinear().domain([0, top]).nice(4).range([98, 4]);
  const drawn: ChartPoint[] = points.map((point, index) => ({
    date: point.date,
    dateText: day(point.date),
    currentText: taka(point.value),
    previousText: taka(point.previous),
    // Each day owns an equal column and its point sits in the middle: the hover columns match.
    x: round(((index + 0.5) / points.length) * 100),
    y: round(scale(point.value)),
    yPrevious: round(scale(point.previous)),
  }));
  const every = Math.max(1, Math.ceil(points.length / X_LABELS));
  const path = (key: "y" | "yPrevious") =>
    line<ChartPoint>()
      .x((p) => p.x)
      .y((p) => p[key])(drawn) ?? "";
  const fill = area<ChartPoint>()
    .x((p) => p.x)
    .y0(98)
    .y1((p) => p.y);
  return {
    points: drawn,
    yTicks: scale
      .ticks(4)
      .map((tick) => ({ at: round(scale(tick)), text: formatAxisMoney(tick) })),
    xTicks: drawn
      .filter((_, index) => index % every === 0)
      .map((p) => ({ at: p.x, text: p.dateText })),
    paths: {
      area: fill(drawn) ?? "",
      current: path("y"),
      previous: path("yPrevious"),
    },
  };
}
