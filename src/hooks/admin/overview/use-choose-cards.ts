"use client";

import { useDialogForm } from "@/hooks/admin/common/use-dialog-form";
import { loadCardsFormSchema } from "@/lib/admin/form-loaders/office";
import { storeCards } from "@/lib/admin/store-cards";
import type { ChooseCardsProps } from "@/types/components/pages/admin-overview";

// Remembers the choice in a cookie, so the server draws the right cards at once.
export const useChooseCards = ({ cards, ui }: ChooseCardsProps) =>
  useDialogForm({
    loadSchema: loadCardsFormSchema,
    messages: null,
    values: { cards },
    problems: {},
    ui,
    save: async (values) => {
      storeCards(
        values.cards.filter(({ shown }) => shown).map(({ card }) => card),
      );
      return { ok: true, data: undefined, meta: undefined };
    },
  });
