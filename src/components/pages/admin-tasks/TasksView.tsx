import { TasksData } from "./TasksData";
import { ModulePage } from "@/components/shared/admin";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { SearchViewProps } from "@/types/components/shared/admin-page";

// /admin/tasks: what staff promised each other and the customers.
export async function TasksView({ searchParams }: SearchViewProps) {
  const { tasks: t } = await getDictionary("adminWork");
  return (
    <ModulePage title={t.heading} description={t.subtitle}>
      <TasksData searchParams={searchParams} />
    </ModulePage>
  );
}
