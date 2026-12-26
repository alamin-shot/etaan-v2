"use client";

import { ListItemCard } from "./ListItemCard";
import { FormAlert } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { useFormList } from "@/hooks/admin/common/use-form-list";
import { fill } from "@/lib/text/fill";
import type { OrderedListProps } from "@/types/components/shared/admin-editor";

// A list in a form that staff order, shorten and extend: messages, tiles, tabs, questions.
export function OrderedList<T extends object>({
  name,
  itemName,
  max,
  add,
  empty,
  t,
  children,
}: OrderedListProps<T>) {
  const list = useFormList(name);
  return (
    <div className="flex flex-col items-start gap-4">
      <ul className="flex w-full flex-col gap-4">
        {list.items.map(({ id }, index) => (
          <ListItemCard
            key={id}
            name={fill(itemName, { n: index + 1 })}
            index={index}
            list={list}
            t={t}
          >
            {children(`${name}.${index}`)}
          </ListItemCard>
        ))}
      </ul>
      {list.error ? <FormAlert tone="error">{list.error}</FormAlert> : null}
      <Button
        type="button"
        size="sm"
        variant="outline"
        disabled={list.items.length >= max}
        onClick={() => list.add(empty())}
      >
        {add}
      </Button>
    </div>
  );
}
