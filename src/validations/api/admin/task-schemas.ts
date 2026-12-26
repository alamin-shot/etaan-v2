import { z } from "zod";

import { TASK_ABOUT, TASK_TEXT_MAX, TASK_VIEWS } from "@/constants/admin/tasks";
import { emptyIsUnset, listOf } from "@/validations/api/admin/list-query";
import { assigneeSchema } from "@/validations/api/admin/order-extra-schemas";
import { isoDateTimeSchema } from "@/validations/api/common-schemas";

const id = z.string().min(1).max(120);
const about = z.object({ kind: z.enum(TASK_ABOUT), id });

export const taskQuerySchema = z.object({
  view: emptyIsUnset(z.enum(TASK_VIEWS)).default("mine"),
  page: emptyIsUnset(z.coerce.number().int().min(1).max(10_000)).default(1),
});

const fields = z.object({
  text: z.string().trim().min(1).max(TASK_TEXT_MAX),
  dueAt: isoDateTimeSchema.nullable(),
  personId: id,
});
export const taskWriteSchema = fields.extend({ about: about.nullable() });
export const taskUpdateSchema = fields.extend({
  version: z.int().positive(),
});
export const taskDoneSchema = z.object({ done: z.boolean() });

export const taskSchema = z.object({
  id,
  text: z.string(),
  dueAt: isoDateTimeSchema.nullable(),
  person: assigneeSchema,
  by: z.string(),
  /** `label`: the order's number or the name; null: about nothing in particular. */
  about: about.extend({ label: z.string() }).nullable(),
  doneAt: isoDateTimeSchema.nullable(),
  version: z.int().positive(),
});

// GET /admin/tasks (BACKEND-ADMIN §31): the earliest date first, those without a date last; done ones
// newest first.
export const taskListSchema = listOf(taskSchema).extend({
  counts: z.object({
    mine: z.int().nonnegative(),
    team: z.int().nonnegative(),
  }),
});
