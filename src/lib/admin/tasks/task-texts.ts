import "server-only";

import { calendarLabels } from "@/lib/admin/calendar-labels";
import { requireStaff } from "@/lib/admin/require-staff";
import { staffData } from "@/lib/admin/staff-data";
import { uiText } from "@/lib/admin/ui-text";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { assigneeListSchema } from "@/validations/api/admin/order-follow-schemas";
import type { TaskTexts } from "@/types/admin/tasks";
import type { AdminMessages } from "@/types/forms/admin";

// Texts and people every task form needs. Without the list of people a task can be for oneself.
export async function taskTexts(admin: AdminMessages): Promise<TaskTexts> {
  const [{ tasks: t }, me, result] = await Promise.all([
    getDictionary("adminWork"),
    requireStaff("/admin/tasks"),
    staffData(
      { method: "GET", path: "/admin/tasks/people" },
      assigneeListSchema,
    ),
  ]);
  const people = result.ok ? result.data.items : [me];
  return {
    people: people.map(({ id, name }) => ({ value: id, label: name })),
    me: me.id,
    calendar: calendarLabels(admin),
    t,
    ui: uiText(admin),
  };
}
