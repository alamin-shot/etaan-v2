"use client";

import { useState } from "react";

import { PreviewRow } from "@/components/pages/dev-ui/PreviewRow";
import { Calendar } from "@/components/ui/calendar";
import { DatePicker } from "@/components/ui/date-picker";
import { useHydrated } from "@/hooks/common/use-hydrated";
import { addDays, todayInDhaka } from "@/lib/date/iso-date";
import type { PreviewMoreProps } from "@/types/components/pages/dev-ui";

// Dev-only demo leaf: min = today, max = 30 days ahead (Asia/Dhaka). "Today" is read only after
// hydration: reading the clock while prerendering a client component is not allowed.
export function DateDemos({ more }: PreviewMoreProps) {
  const hydrated = useHydrated();
  const [value, setValue] = useState<string | undefined>(undefined);
  if (!hydrated) return null;
  const today = todayInDhaka();
  const max = addDays(today, 30);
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
          today={today}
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
          today={today}
          labels={labels}
          className="w-72"
        />
      </PreviewRow>
    </>
  );
}
