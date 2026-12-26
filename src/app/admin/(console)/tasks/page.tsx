import { TasksView } from "@/components/pages/admin-tasks";
import { adminPageTitle } from "@/lib/admin/admin-page-title";

export const generateMetadata = () => adminPageTitle("tasksTitle");

// Tasks (plan 26 E): dynamic per request.
export default function AdminTasksPage({
  searchParams,
}: PageProps<"/admin/tasks">) {
  return <TasksView searchParams={searchParams} />;
}
