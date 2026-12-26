"use client";

import { useEffect } from "react";
import { useFormContext, useWatch } from "react-hook-form";

import type { ReturnFormValues } from "@/types/forms/admin-return";

// One line of the new case: is it ticked, may it be, and does it need a new item?
export function useReturnLine(index: number, exchangeOnly: boolean) {
  const { control, setValue } = useFormContext<ReturnFormValues>();
  const [kind, picked] = useWatch({
    control,
    name: ["kind", `lines.${index}.picked`],
  });
  const locked = exchangeOnly && kind === "return";
  useEffect(() => {
    if (locked) setValue(`lines.${index}.picked`, false);
  }, [locked, index, setValue]);
  return { locked, picked, exchange: kind === "exchange" };
}
