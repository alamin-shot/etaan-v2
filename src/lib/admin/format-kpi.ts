import { formatMoney } from "@/lib/money/format-money";
import { INTL_LOCALE } from "@/lib/date/format-date";
import { fill } from "@/lib/text/fill";
import type { OverviewKpi } from "@/types/api/admin/overview";
import type { AdminOverviewText } from "@/types/components/shared/admin";

const count = new Intl.NumberFormat(INTL_LOCALE);
const percent = new Intl.NumberFormat(INTL_LOCALE, {
  maximumFractionDigits: 1,
});

export function formatKpiValue({ format, value }: OverviewKpi) {
  if (format === "money") return formatMoney(Math.round(value / 100) * 100);
  if (format === "percent") return `${percent.format(value)}%`;
  return count.format(value);
}

// For these KPIs a fall is good news (user, 2026-12-21).
const LOWER_IS_BETTER: readonly OverviewKpi["key"][] = ["returnRate"];

// Above this a percentage says nothing any more: the figure counts as new (D-310).
const MAX_PERCENT = 999;

// "Up 12% vs previous period" (D-250 Q5); no previous value counts as no change. `mood` is the
// colour: good or bad news.
export function kpiDelta(
  { key, value, previous }: OverviewKpi,
  t: AdminOverviewText,
) {
  const change = previous ? ((value - previous) / previous) * 100 : 0;
  const rounded = Math.round(Math.abs(change));
  const label = `${rounded}%`;
  if (rounded === 0) {
    return {
      direction: "flat" as const,
      mood: "neutral" as const,
      text: t.deltaFlat,
      percent: label,
    };
  }
  const good = change > 0 !== LOWER_IS_BETTER.includes(key);
  const mood = good ? ("good" as const) : ("bad" as const);
  if (change > MAX_PERCENT) {
    return {
      direction: "up" as const,
      mood,
      text: t.deltaNewLong,
      percent: t.deltaNew,
    };
  }
  const text = fill(change > 0 ? t.deltaUp : t.deltaDown, {
    percent: label,
  });
  return {
    mood,
    direction: change > 0 ? ("up" as const) : ("down" as const),
    text,
    percent: label,
  };
}
