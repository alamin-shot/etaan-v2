"use client";

import { useFormContext, useWatch } from "react-hook-form";

import type { MenuFormValues } from "@/types/forms/admin-shop-menu";

const shown = <T extends { shown: boolean }>(items: readonly T[]) =>
  items.filter((item) => item.shown);

// The form's links as customers will see them.
export function useMenuPreview() {
  const { control } = useFormContext<MenuFormValues>();
  const [top, columns, sale] = useWatch({
    control,
    name: ["top", "columns", "sale"],
  });
  return {
    top: shown(top),
    columns: shown(columns).map((column) => ({
      ...column,
      links: shown(column.links),
    })),
    sale: shown(sale),
  };
}
