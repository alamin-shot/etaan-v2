"use client";

import { CalendarGrid } from "./CalendarGrid";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { useCalendar } from "@/hooks/common/use-calendar";
import { cn } from "@/lib/cn";
import { formatIsoDate, intlLocale } from "@/lib/date/format-date";
import { todayInDhaka } from "@/lib/date/iso-date";
import { monthGrid } from "@/lib/date/month-grid";
import { weekStart } from "@/lib/date/week-start";
import type { CalendarProps } from "@/types/components/ui/calendar";

// Single-date calendar; month names, weekdays and digits come from Intl (en / bn).
export function Calendar(props: CalendarProps) {
  const { value, onChange, min, max, locale, labels, focusOnMount, className } =
    props;
  const today = props.today ?? todayInDhaka();
  const firstDay = weekStart(intlLocale(locale));
  const { focused, month, gridRef, onKeyDown, showMonth, pick } = useCalendar({
    value,
    onChange,
    min,
    max,
    today,
    firstDay,
    focusOnMount,
  });
  const title = formatIsoDate(focused, locale, {
    month: "long",
    year: "numeric",
  });

  return (
    <div ref={gridRef} className={cn("w-72 p-3", className)}>
      <div className="mb-2 flex items-center justify-between">
        <IconButton
          label={labels.previousMonth}
          icon={<Icon name="chevron-left" />}
          size="sm"
          onClick={() => showMonth(-1)}
        />
        <h2 aria-live="polite" className="text-sm font-bold">
          {title}
        </h2>
        <IconButton
          label={labels.nextMonth}
          icon={<Icon name="chevron-right" />}
          size="sm"
          onClick={() => showMonth(1)}
        />
      </div>
      <CalendarGrid
        weeks={monthGrid(focused, firstDay)}
        month={month}
        value={value}
        focused={focused}
        today={today}
        min={min}
        max={max}
        locale={locale}
        onPick={pick}
        onKeyDown={onKeyDown}
      />
    </div>
  );
}
