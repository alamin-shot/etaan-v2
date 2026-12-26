"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";

import { useLazyZodResolver } from "@/hooks/form/use-lazy-zod-resolver";
import { loadTextFormSchema } from "@/lib/admin/form-loaders/text";
import type { TextFormRules, TextFormValues } from "@/types/forms/admin-text";

// A form with one text field, called "text".
export function useTextForm({ max, message }: TextFormRules) {
  const rules = useMemo(() => ({ max, message }), [max, message]);
  return useForm<TextFormValues>({
    resolver: useLazyZodResolver(loadTextFormSchema, rules),
    defaultValues: { text: "" },
  });
}
