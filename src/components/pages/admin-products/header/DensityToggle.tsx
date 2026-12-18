"use client";

import { Button } from "@/components/ui/button";
import { TABLE_DENSITIES } from "@/constants/admin/list";
import { useTableDensity } from "@/hooks/admin/products/use-table-density";
import type { DensityToggleProps } from "@/types/components/pages/admin-products";

// Comfortable or compact rows, remembered on this device (plan 07 §4).
export function DensityToggle({ t }: DensityToggleProps) {
  const { density, setDensity } = useTableDensity();
  return (
    <div role="group" aria-label={t.density.label} className="flex">
      {TABLE_DENSITIES.map((option) => (
        <Button
          key={option}
          size="sm"
          variant={density === option ? "secondary" : "ghost"}
          aria-pressed={density === option}
          onClick={() => setDensity(option)}
        >
          {t.density[option]}
        </Button>
      ))}
    </div>
  );
}
