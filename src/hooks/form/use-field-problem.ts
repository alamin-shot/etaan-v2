"use client";

import { useFormContext } from "react-hook-form";

// The error of a whole group of fields, e.g. "choose at least one".
export function useFieldProblem(name: string): string | undefined {
  const { getFieldState, formState } = useFormContext();
  const { error } = getFieldState(name, formState);
  return error?.root?.message ?? error?.message;
}
