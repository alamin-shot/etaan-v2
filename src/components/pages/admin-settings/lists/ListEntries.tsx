"use client";

import { ListEntry } from "./ListEntry";
import { ListItemCard } from "@/components/shared/admin/editor";
import { FormAlert } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { CHOICE_LIMITS } from "@/constants/admin/lists";
import { useListEntries } from "@/hooks/admin/lists/use-list-entries";
import type { ListEntriesProps } from "@/types/components/pages/admin-lists";

// Every entry with its place in the list; what is in use has no "remove".
export function ListEntries({ kind, t }: ListEntriesProps) {
  const { list, values, add } = useListEntries(kind);
  return (
    <div className="flex flex-col items-start gap-4">
      <ul className="flex w-full flex-col gap-3">
        {list.items.map(({ id }, index) => {
          const { name, uses = 0 } = values[index] ?? {};
          return (
            <ListItemCard
              key={id}
              name={name || t.newItem}
              index={index}
              list={list}
              keep={uses > 0}
              t={t.list}
            >
              <ListEntry
                path={`items.${index}`}
                uses={uses}
                kind={kind}
                t={t}
              />
            </ListItemCard>
          );
        })}
      </ul>
      {list.error ? <FormAlert tone="error">{list.error}</FormAlert> : null}
      <Button
        type="button"
        size="sm"
        variant="outline"
        disabled={list.items.length >= CHOICE_LIMITS.items}
        onClick={add}
      >
        {t.add}
      </Button>
    </div>
  );
}
