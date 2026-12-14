"use client";

import { useState } from "react";

import { PreviewRow } from "@/components/pages/dev-ui/PreviewRow";
import { Calendar } from "@/components/ui/calendar";
import { DatePicker } from "@/components/ui/date-picker";
import { addDays, todayInDhaka } from "@/lib/date/iso-date";
import type { PreviewMoreProps } from "@/types/components/pages/dev-ui";

// Dev-only demo leaf: min = today, max = 30 days ahead (Asia/Dhaka).
export function DateDemos({ more, locale }: PreviewMoreProps) {
  const today = todayInDhaka();
  const max = addDays(today, 30);
  const [value, setValue] = useState<string | undefined>(undefined);
  const labels = {
    previousMonth: more.previousMonth,
    nextMonth: more.nextMonth,
  };
  return (
    <>
      <PreviewRow label="Calendar">
        <Calendar
          value={value}
          onChange={setValue}
          min={today}
          max={max}
          locale={locale}
          labels={labels}
        />
      </PreviewRow>
      <PreviewRow label="DatePicker">
        <DatePicker
          label={more.deliveryDate}
          placeholder={more.pickDate}
          hint={more.dateHint}
          value={value}
          onChange={setValue}
          min={today}
          max={max}
          locale={locale}
          labels={labels}
          className="w-72"
        />
      </PreviewRow>
    </>
  );
}
