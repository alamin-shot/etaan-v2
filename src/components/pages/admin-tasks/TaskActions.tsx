import { TaskDone, TaskForm } from "@/components/shared/admin/tasks";
import type { TaskRowProps } from "@/types/admin/tasks";

export function TaskActions({ task, texts }: Omit<TaskRowProps, "canEdit">) {
  return (
    <>
      <TaskDone task={task} t={texts.t} ui={texts.ui} />
      {task.doneAt ? null : (
        <TaskForm key={task.version} task={task} about={null} {...texts} />
      )}
    </>
  );
}
