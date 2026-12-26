import type { Task } from "@/types/admin/tasks";

// Open and past its time.
export const isLate = (
  { dueAt, doneAt }: Pick<Task, "dueAt" | "doneAt">,
  now = Date.now(),
) => dueAt !== null && doneAt === null && Date.parse(dueAt) < now;
