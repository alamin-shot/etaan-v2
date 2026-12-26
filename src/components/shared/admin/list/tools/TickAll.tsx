"use client";

import { SelectBox } from "@/components/shared/admin/data-table/SelectBox";
import { useTickAll } from "@/hooks/admin/common/use-tick-all";
import type { TickAllProps } from "@/types/components/shared/admin-items";

export function TickAll({ ids, label }: TickAllProps) {
  const { all, toggle } = useTickAll(ids);
  return <SelectBox label={label} checked={all} onChange={toggle} />;
}
