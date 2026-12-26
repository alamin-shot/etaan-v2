"use client";

import { useFormContext, useWatch } from "react-hook-form";

import type { CardsFormValues } from "@/types/forms/admin-office";

// The card at one place of the list, and changing places with a neighbour.
export function useCardRow(index: number) {
  const { control, getValues, setValue } = useFormContext<CardsFormValues>();
  const card = useWatch({ control, name: `cards.${index}.card` });
  return {
    card,
    move: (to: number) => {
      const cards = [...getValues("cards")];
      cards.splice(to, 0, ...cards.splice(index, 1));
      setValue("cards", cards, { shouldDirty: true });
    },
  };
}
