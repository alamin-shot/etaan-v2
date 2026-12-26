"use client";

import { useMemo } from "react";

import { useDialogForm } from "@/hooks/admin/common/use-dialog-form";
import { loadTextFormSchema } from "@/lib/admin/form-loaders/text";
import type { TextDialogProps } from "@/types/components/shared/admin-dialog";
import type { TextFormValues } from "@/types/forms/admin-text";

const EMPTY: TextFormValues = { text: "" };

// One text, checked, then the step it belongs to.
export function useTextDialog({
  max,
  required,
  work,
  problems,
  ui,
}: TextDialogProps) {
  const messages = useMemo(() => ({ max, message: required }), [max, required]);
  return useDialogForm({
    loadSchema: loadTextFormSchema,
    messages,
    values: EMPTY,
    problems,
    ui,
    save: ({ text }, key) => work(text, key),
  });
}
