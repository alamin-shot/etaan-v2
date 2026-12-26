import type { CalendarLabels } from "@/types/components/ui/calendar";
import type { AdminMessages } from "@/types/forms/admin";

export const calendarLabels = (t: AdminMessages): CalendarLabels => ({
  previousMonth: t.overview.rangePrevMonth,
  nextMonth: t.overview.rangeNextMonth,
});
