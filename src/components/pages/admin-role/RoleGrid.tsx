"use client";

import { FormAlert } from "@/components/shared/form";
import { Checkbox } from "@/components/ui/checkbox";
import { useRoleTicks } from "@/hooks/admin/staff/use-role-ticks";
import type { RoleGridProps } from "@/types/admin/roles";

// One line per area with everything that can be ticked there.
export function RoleGrid({ areas }: RoleGridProps) {
  const { has, tick, error } = useRoleTicks();
  return (
    <div className="flex flex-col divide-y divide-border">
      {error ? <FormAlert tone="error">{error}</FormAlert> : null}
      {areas.map(({ id, label, rights }) => (
        <fieldset
          key={id}
          className="grid gap-x-6 py-3 sm:grid-cols-[12rem_1fr]"
        >
          <legend className="sr-only">{label}</legend>
          <span aria-hidden="true" className="py-2 text-sm font-medium">
            {label}
          </span>
          <div className="flex flex-wrap gap-x-6">
            {rights.map((right) => (
              <Checkbox
                key={right.value}
                label={right.label}
                checked={has(right.value)}
                onChange={() => tick(right.value)}
              />
            ))}
          </div>
        </fieldset>
      ))}
    </div>
  );
}
