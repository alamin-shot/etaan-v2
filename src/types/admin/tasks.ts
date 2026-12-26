import type { z } from "zod";

import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type { FilterOption } from "@/types/components/shared/admin-filters";
import type { CalendarLabels } from "@/types/components/ui/calendar";
import type { AdminMessages } from "@/types/forms/admin";
import type { Messages } from "@/types/i18n/messages";
import type { ItemAction, ItemsText } from "@/types/admin/items";
import type { createTaskFormSchema } from "@/validations/admin/task-form-schema";
import type {
  taskListSchema,
  taskQuerySchema,
  taskSchema,
  taskUpdateSchema,
  taskWriteSchema,
} from "@/validations/api/admin/task-schemas";

export type Task = z.output<typeof taskSchema>;
export type TaskList = z.output<typeof taskListSchema>;
export type TaskQuery = z.output<typeof taskQuerySchema>;
export type TaskWrite = z.output<typeof taskWriteSchema>;
export type TaskUpdate = z.output<typeof taskUpdateSchema>;
export type TaskAbout = NonNullable<TaskWrite["about"]>;
export type TasksText = Messages["adminWork"]["tasks"];
export type TaskFormValues = z.infer<ReturnType<typeof createTaskFormSchema>>;

/** What every task form needs. */
export type TaskTexts = {
  people: FilterOption[];
  /** The one a new task is for. */
  me: string;
  calendar: CalendarLabels;
  t: TasksText;
  ui: AdminUiText;
};

export type TaskFormProps = TaskTexts & {
  /** null: a new one. */
  task: Task | null;
  about: TaskAbout | null;
  /** "New" in the top bar opens this one. */
  fromAddress?: boolean;
};

export type TaskRowProps = {
  task: Task;
  /** This role may change tasks. */
  canEdit: boolean;
  texts: TaskTexts;
};

export type TaskDoneProps = { task: Task; t: TasksText; ui: AdminUiText };

export type TasksTableProps = {
  list: TaskList;
  query: TaskQuery;
  canEdit: boolean;
  /** The row menu; none while the list tools are off. */
  actions: readonly ItemAction[];
  text: ItemsText;
  texts: TaskTexts;
  admin: AdminMessages;
};

export type TaskDueProps = { task: Task; admin: AdminMessages; t: TasksText };

export type TaskPanelProps = { about: TaskAbout; admin: AdminMessages };
