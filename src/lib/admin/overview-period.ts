import { addDays, isoToUtc } from "@/lib/date/iso-date";
import type {
  OverviewPeriods,
  OverviewRangeInput,
} from "@/types/admin/overview";

const DAY_MS = 24 * 60 * 60 * 1000;
const PRESET_DAYS = { today: 1, "7d": 7, "30d": 30 } as const;

// The dates a range covers (Asia/Dhaka days) and the period just before it, of the same length,
// for the "vs previous period" change (D-250 Q5). Custom without valid dates falls back to 7 days.
export function overviewPeriod(
  input: OverviewRangeInput,
  today: string,
): OverviewPeriods {
  const custom =
    input.range === "custom" &&
    input.from &&
    input.to &&
    input.from <= input.to;
  const to = custom && input.to ? input.to : today;
  const from =
    custom && input.from
      ? input.from
      : addDays(
          today,
          1 - PRESET_DAYS[input.range === "custom" ? "7d" : input.range],
        );
  const days =
    Math.round((isoToUtc(to).getTime() - isoToUtc(from).getTime()) / DAY_MS) +
    1;
  return {
    current: { from, to },
    previous: { from: addDays(from, -days), to: addDays(from, -1) },
    days,
  };
}
