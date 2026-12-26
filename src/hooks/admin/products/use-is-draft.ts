"use client";

import { useFormContext, useWatch } from "react-hook-form";

import type { ProductFormValues } from "@/types/forms/admin-product";

// The status chosen in the editor's form is "Draft".
export function useIsDraft() {
  const { control } = useFormContext<ProductFormValues>();
  return useWatch({ control, name: "status" }) === "draft";
}
