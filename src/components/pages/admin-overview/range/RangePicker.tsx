"use client";

import { CustomRangeForm } from "./CustomRangeForm";
import { Button } from "@/components/ui/button";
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
      <div role="group" aria-label={t.range} className="flex flex-wrap gap-2">
        {OVERVIEW_RANGES.map((key) => (
          <Button
            key={key}
            size="sm"
            variant={range.active === key ? "primary" : "outline"}
            aria-pressed={range.active === key}
            onClick={() => range.choose(key)}
          >
            {t[LABEL_KEY[key]]}
          </Button>
        ))}
      </div>
      {range.custom && (
        <CustomRangeForm t={t} form={range.form} onApply={range.apply} />
      )}
    </div>
  );
}
