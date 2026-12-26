import "server-only";

import { moduleWrite } from "@/lib/server-functions/routes/module-write";
import {
  taskDoneSchema,
  taskSchema,
  taskUpdateSchema,
  taskWriteSchema,
} from "@/validations/api/admin/task-schemas";
import type { ServerRoute } from "@/types/server-functions/server-call";

const task = { module: "tasks", result: taskSchema } as const;

// Tasks between staff (BACKEND-ADMIN §31).
export const STAFF_TASK_ROUTES: readonly ServerRoute[] = [
  moduleWrite({
    ...task,
    method: "POST",
    pattern: "/tasks",
    permission: "tasks.create",
    body: taskWriteSchema,
    keyed: true,
  }),
  moduleWrite({
    ...task,
    method: "PATCH",
    pattern: "/tasks/:id",
    permission: "tasks.edit",
    body: taskUpdateSchema,
  }),
  moduleWrite({
    ...task,
    method: "POST",
    pattern: "/tasks/:id/done",
    permission: "tasks.edit",
    body: taskDoneSchema,
  }),
];
