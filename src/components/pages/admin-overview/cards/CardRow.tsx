"use client";

import { CheckboxField } from "@/components/shared/form";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { useCardRow } from "@/hooks/admin/overview/use-card-row";
import { fill } from "@/lib/text/fill";
import type { CardRowProps } from "@/types/components/pages/admin-overview";

// One place in the order: tick, move up, move down.
export function CardRow({ index, last, t }: CardRowProps) {
  const { card, move } = useCardRow(index);
  const name = t.names[card];
  const button = { size: "sm", variant: "ghost" } as const;
  return (
    <li className="flex items-center gap-1 py-1">
      <div className="min-w-0 flex-1">
        <CheckboxField name={`cards.${index}.shown`} label={name} />
      </div>
      <IconButton
        label={fill(t.list.up, { name })}
        icon={<Icon name="chevron-up" />}
        disabled={index === 0}
        onClick={() => move(index - 1)}
        {...button}
      />
      <IconButton
        label={fill(t.list.down, { name })}
        icon={<Icon name="chevron-down" />}
        disabled={index === last}
        onClick={() => move(index + 1)}
        {...button}
      />
    </li>
  );
}
