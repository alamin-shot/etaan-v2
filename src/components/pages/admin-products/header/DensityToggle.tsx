"use client";

import { SegmentedControl } from "@/components/ui/segmented";
import { TABLE_DENSITIES } from "@/constants/admin/list";
import { useTableDensity } from "@/hooks/admin/products/use-table-density";
import type { DensityToggleProps } from "@/types/components/pages/admin-products";

// Comfortable or compact rows, remembered on this device (plan 07 §4).
export function DensityToggle({ t }: DensityToggleProps) {
  const { density, setDensity } = useTableDensity();
  return (
    <SegmentedControl
      label={t.density.label}
      value={density}
      onChange={setDensity}
      options={TABLE_DENSITIES.map((value) => ({
        value,
        label: t.density[value],
      }))}
    />
  );
}
