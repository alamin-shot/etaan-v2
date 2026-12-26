import { adminRequest } from "@/lib/admin/http/admin-request";
import { taskSchema } from "@/validations/api/admin/task-schemas";
import type { TaskUpdate, TaskWrite } from "@/types/admin/tasks";

// Tasks between staff (BACKEND-ADMIN §31); they are deleted like everything else, into the bin.
export const addTask = (data: TaskWrite, idempotencyKey: string) =>
  adminRequest(
    { method: "POST", url: "/tasks", data, idempotencyKey },
    taskSchema,
  );

export const updateTask = (id: string, data: TaskUpdate) =>
  adminRequest({ method: "PATCH", url: `/tasks/${id}`, data }, taskSchema);

export const setTaskDone = (id: string, done: boolean) =>
  adminRequest(
    { method: "POST", url: `/tasks/${id}/done`, data: { done } },
    taskSchema,
  );
