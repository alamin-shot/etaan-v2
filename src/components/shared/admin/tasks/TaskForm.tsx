"use client";

import { DialogForm } from "@/components/shared/admin/editor/DialogForm";
import {
  DateTimeField,
  SelectField,
  TextField,
} from "@/components/shared/form";
import { TASK_TEXT_MAX } from "@/constants/admin/tasks";
import { useTaskForm } from "@/hooks/admin/work/use-task-form";
import { fill } from "@/lib/text/fill";
import type { TaskFormProps } from "@/types/admin/tasks";

export function TaskForm(props: TaskFormProps) {
  const state = useTaskForm(props);
  const { task, people, calendar, t, ui } = props;
  return (
    <DialogForm
      state={state}
      label={task ? t.edit : t.add}
      labelNamed={task ? fill(t.editNamed, { name: task.text }) : undefined}
      variant={task || props.about ? "outline" : "primary"}
      title={task ? t.edit : t.addTitle}
      submit={t.save}
      again={!task}
      ui={ui}
    >
      <TextField
        name="text"
        label={t.text}
        hint={t.textHint}
        autoComplete="off"
        maxLength={TASK_TEXT_MAX}
        required
      />
      <SelectField
        name="personId"
        label={t.person}
        placeholder={t.personPlaceholder}
        options={people}
        required
      />
      <DateTimeField
        name="due"
        label={t.due}
        placeholder={t.dueDay}
        timeLabel={t.dueTime}
        clear={t.noDue}
        calendar={calendar}
      />
    </DialogForm>
  );
}
