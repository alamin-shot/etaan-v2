"use client";

import { CustomRangeForm } from "./CustomRangeForm";
import { SegmentedControl } from "@/components/ui/segmented";
import { OVERVIEW_RANGES } from "@/constants/admin/overview";
import { useOverviewRange } from "@/hooks/admin/overview/use-overview-range";
import type { RangePickerProps } from "@/types/components/pages/admin-overview";

const LABEL_KEY = {
  today: "rangeToday",
  "7d": "range7d",
  "30d": "range30d",
  custom: "rangeCustom",
} as const;

// Today / Last 7 days / Last 30 days / Custom (D-250 Q5); the choice is kept in the URL.
export function RangePicker({ value, t }: RangePickerProps) {
  const range = useOverviewRange(value, t);
  return (
    <div className="flex flex-col gap-3">
      <SegmentedControl
        label={t.range}
        value={range.active}
        onChange={range.choose}
        options={OVERVIEW_RANGES.map((key) => ({
          value: key,
          label: t[LABEL_KEY[key]],
        }))}
      />
      {range.custom && (
        <CustomRangeForm t={t} form={range.form} onApply={range.apply} />
      )}
    </div>
  );
}
