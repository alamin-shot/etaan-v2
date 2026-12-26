import { calendarLabels } from "@/lib/admin/calendar-labels";
import type { ListFilter } from "@/types/components/shared/admin-filters";
import type { AdminMessages } from "@/types/forms/admin";

// "From" and "To" for a list with dates (?from=&to=).
export function dayFilters(
  admin: AdminMessages,
  t: { from: string; to: string; date: string },
): ListFilter[] {
  const day = { placeholder: t.date, labels: calendarLabels(admin) };
  return [
    { kind: "date", name: "from", label: t.from, ...day },
    { kind: "date", name: "to", label: t.to, ...day },
  ];
}
