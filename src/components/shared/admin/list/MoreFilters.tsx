"use client";

import { useId } from "react";

import { FilterFields } from "./FilterFields";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { useDisclosure } from "@/hooks/common/use-disclosure";
import { fill } from "@/lib/text/fill";
import type { MoreFiltersProps } from "@/types/components/shared/admin-filters";

// The main filters, and the others behind a button that says how many of them are set (D-310).
export function MoreFilters({
  filters,
  more,
  list,
  t,
  children,
}: MoreFiltersProps) {
  const { open, onToggle } = useDisclosure();
  const id = useId();
  const count = more.filter(({ name }) => list.value(name) !== "").length;
  return (
    <div className="flex flex-col gap-3">
      <FilterFields filters={filters} list={list} all={t.all}>
        <Button
          variant="outline"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={id}
          iconRight={
            <Icon name={open ? "chevron-up" : "chevron-down"} size={16} />
          }
        >
          {count ? fill(t.moreFiltersCount, { count }) : t.moreFilters}
        </Button>
        {children}
      </FilterFields>
      <div id={id} hidden={!open}>
        {open ? <FilterFields filters={more} list={list} all={t.all} /> : null}
      </div>
    </div>
  );
}
