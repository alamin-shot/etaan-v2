"use client";

import { TextField } from "@/components/shared/form";
import { useCountLines } from "@/hooks/admin/purchasing/use-count-lines";
import { countDifference } from "@/lib/admin/purchasing/count-difference";
import { cn } from "@/lib/cn";
import { fill } from "@/lib/text/fill";
import type { CountFieldProps } from "@/types/components/pages/admin-stock-tools";

// The counted number of one item, and how far it is from the system.
export function CountField({ index, name, t }: CountFieldProps) {
  const line = useCountLines()[index];
  const difference = line ? countDifference(line) : null;
  const signed = `${(difference ?? 0) > 0 ? "+" : ""}${difference}`;
  return (
    <div className="flex flex-col gap-1">
      <TextField
        name={`lines.${index}.qty`}
        label={t.counted}
        aria-label={fill(t.countedNamed, { name })}
        inputMode="numeric"
        autoComplete="off"
        maxLength={6}
        className="w-36"
      />
      <p className="text-xs text-fg-muted">
        {fill(t.system, { count: line?.stock ?? 0 })}
      </p>
      {difference === null ? null : (
        <p
          className={cn(
            "text-xs",
            difference ? "text-warning" : "text-success",
          )}
        >
          {difference ? fill(t.difference, { count: signed }) : t.same}
        </p>
      )}
    </div>
  );
}
