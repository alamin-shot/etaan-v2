"use client";

import { SelectBox } from "@/components/shared/admin/data-table/SelectBox";
import { useRowTick } from "@/hooks/admin/common/use-row-tick";
import type { RowTickProps } from "@/types/components/shared/admin-items";

export function RowTick({ id, label }: RowTickProps) {
  const { ticked, toggle } = useRowTick(id);
  return (
    <SelectBox label={label} checked={ticked} onChange={toggle} data-row-tick />
  );
}
