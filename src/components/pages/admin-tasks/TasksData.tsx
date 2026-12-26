import { TasksTable } from "./TasksTable";
import { TaskForm } from "@/components/shared/admin/tasks";
import { TabLinks } from "@/components/ui/tabs";
import { TASK_VIEWS } from "@/constants/admin/tasks";
import { ItemProblems } from "@/components/shared/admin/list/tools/ItemProblems";
import { allowedActions } from "@/lib/admin/items/item-permission";
import { parseListParams } from "@/lib/admin/list/parse-list-params";
import { withCount } from "@/lib/admin/list/with-count";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { pageData } from "@/lib/admin/page-data";
import { requirePermission } from "@/lib/admin/require-permission";
import { staffData } from "@/lib/admin/staff-data";
import { taskTexts } from "@/lib/admin/tasks/task-texts";
import { tasksHref } from "@/lib/admin/tasks/tasks-href";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import {
  taskListSchema,
  taskQuerySchema,
} from "@/validations/api/admin/task-schemas";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

// Mine, everyone's, and what is done.
export async function TasksData({ searchParams }: SearchViewProps) {
  const query = parseListParams(taskQuerySchema, await searchParams);
  const admin = await getDictionary("admin");
  const [{ permissions }, { items: text }, texts, result] = await Promise.all([
    requirePermission("tasks.view", tasksHref(query, query.page)),
    getDictionary("adminTools"),
    taskTexts(admin),
    staffData({ method: "GET", path: "/admin/tasks", query }, taskListSchema),
  ]);
  const list = pageData(result, "Tasks");
  const { t } = texts;
  const count = { ...list.counts, done: undefined };
  return (
    <>
      {permissions.includes("tasks.create") ? (
        <div>
          <TaskForm task={null} about={null} fromAddress {...texts} />
        </div>
      ) : null}
      <TabLinks
        label={t.tabs.label}
        value={query.view}
        items={TASK_VIEWS.map((id) => ({
          id,
          label: withCount(t.tabs[id], count[id], admin.orders.tabs.count),
          href: tasksHref({ view: id === "mine" ? undefined : id }),
        }))}
      />
      <ItemProblems t={text} />
      <TasksTable
        list={list}
        query={query}
        canEdit={permissions.includes("tasks.edit")}
        actions={
          isModuleOn("listTools") ? allowedActions("tasks", permissions) : []
        }
        {...{ text, texts, admin }}
      />
    </>
  );
}
