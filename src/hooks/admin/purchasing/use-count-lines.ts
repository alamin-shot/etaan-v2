"use client";

import { useFormContext, useWatch } from "react-hook-form";

import type { CountFormValues } from "@/types/forms/admin-purchasing";

// The lines of the count sheet as typed so far.
export function useCountLines() {
  const { control } = useFormContext<CountFormValues>();
  return useWatch({ control, name: "lines" });
}
