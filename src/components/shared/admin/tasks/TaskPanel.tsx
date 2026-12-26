import { TaskDone } from "./TaskDone";
import { TaskDue } from "./TaskDue";
import { TaskForm } from "./TaskForm";
import { Panel } from "@/components/shared/admin/Panel";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { requireStaff } from "@/lib/admin/require-staff";
import { staffData } from "@/lib/admin/staff-data";
import { taskTexts } from "@/lib/admin/tasks/task-texts";
import { taskListSchema } from "@/validations/api/admin/task-schemas";
import type { TaskPanelProps } from "@/types/admin/tasks";

// The open tasks about one order, product or customer, on its page.
export async function TaskPanel({ about, admin }: TaskPanelProps) {
  if (!isModuleOn("tasks")) return null;
  const { permissions } = await requireStaff("/admin");
  if (!permissions.includes("tasks.view")) return null;
  const [texts, result] = await Promise.all([
    taskTexts(admin),
    staffData(
      {
        method: "GET",
        path: "/admin/tasks",
        query: { view: "team", ...about },
      },
      taskListSchema,
    ),
  ]);
  if (!result.ok) return null;
  const { t, ui } = texts;
  const { items } = result.data;
  return (
    <Panel id="tasks" title={t.panel}>
      <div className="flex flex-col items-start gap-4 p-5 text-sm">
        {items.length ? (
          <ul className="flex w-full flex-col gap-3">
            {items.map((task) => (
              <li key={task.id} className="flex flex-wrap items-center gap-3">
                <div className="me-auto min-w-0">
                  <p className="font-medium break-words">{task.text}</p>
                  <p className="text-xs text-fg-muted">
                    {task.person.name} ·{" "}
                    <TaskDue task={task} admin={admin} t={t} />
                  </p>
                </div>
                {permissions.includes("tasks.edit") ? (
                  <TaskDone task={task} t={t} ui={ui} />
                ) : null}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-fg-muted">{t.panelEmpty}</p>
        )}
        {permissions.includes("tasks.create") ? (
          <TaskForm task={null} about={about} {...texts} />
        ) : null}
      </div>
    </Panel>
  );
}
