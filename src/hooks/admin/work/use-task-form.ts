"use client";

import { useDialogForm } from "@/hooks/admin/common/use-dialog-form";
import { useOpenFromAddress } from "@/hooks/admin/common/use-open-from-address";
import { loadTaskFormSchema } from "@/lib/admin/form-loaders/work";
import { fromMoment, toMoment } from "@/lib/date/moment";
import type { TaskFormProps, TaskFormValues } from "@/types/admin/tasks";

const service = () => import("@/services/admin/tasks");
const MORNING = "10:00";

// Adds or changes one task; a new one is for oneself until someone else is chosen.
export function useTaskForm(props: TaskFormProps) {
  const { task, about, me, fromAddress = false, t, ui } = props;
  const due = toMoment(task?.dueAt ?? null);
  const values: TaskFormValues = {
    text: task?.text ?? "",
    personId: task?.person.id ?? me,
    due: due.day ? due : { ...due, time: MORNING },
  };
  const state = useDialogForm({
    loadSchema: loadTaskFormSchema,
    messages: t.errors,
    values,
    problems: {},
    ui,
    save: async ({ due: until, ...rest }, key) => {
      const { addTask, updateTask } = await service();
      const body = { ...rest, dueAt: fromMoment(until) };
      return task
        ? updateTask(task.id, { ...body, version: task.version })
        : addTask({ ...body, about }, key);
    },
  });
  useOpenFromAddress(state.open, fromAddress);
  return state;
}
