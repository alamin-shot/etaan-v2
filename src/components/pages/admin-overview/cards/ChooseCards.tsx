"use client";

import { CardRow } from "./CardRow";
import { DialogForm } from "@/components/shared/admin/editor/DialogForm";
import { useChooseCards } from "@/hooks/admin/overview/use-choose-cards";
import type { ChooseCardsProps } from "@/types/components/pages/admin-overview";

// "Choose cards": which ones show, and in which order.
export function ChooseCards(props: ChooseCardsProps) {
  const state = useChooseCards(props);
  const { cards, t, ui } = props;
  return (
    <div className="flex justify-end">
      <DialogForm
        state={state}
        label={t.edit}
        title={t.title}
        submit={t.save}
        ui={ui}
      >
        <p className="text-sm text-fg-muted">{t.hint}</p>
        <ol className="divide-y divide-border">
          {cards.map(({ card }, index) => (
            <CardRow key={card} index={index} last={cards.length - 1} t={t} />
          ))}
        </ol>
      </DialogForm>
    </div>
  );
}
