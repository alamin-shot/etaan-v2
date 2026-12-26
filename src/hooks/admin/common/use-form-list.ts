"use client";

import { useFieldArray, useFormContext } from "react-hook-form";

import type { FormListState } from "@/types/hooks/admin-editor";

// One list of the surrounding <Form>: add, move, remove, and its own error ("add at least one").
export function useFormList(name: string): FormListState {
  const { control, getFieldState, formState } = useFormContext();
  const { fields, append, move, remove } = useFieldArray({ control, name });
  const { error } = getFieldState(name, formState);
  return {
    items: fields,
    add: (item) => append(item),
    move,
    remove,
    error: error?.root?.message ?? error?.message,
  };
}
