"use client";

import { useCountLines } from "@/hooks/admin/purchasing/use-count-lines";
import { countSummary } from "@/lib/admin/purchasing/count-difference";
import { fill } from "@/lib/text/fill";
import type { CountFieldProps } from "@/types/components/pages/admin-stock-tools";

// "Counted: 12. Different: 3."
export function CountSummary({ t }: Pick<CountFieldProps, "t">) {
  return (
    <p aria-live="polite" className="text-sm font-medium">
      {fill(t.summary, countSummary(useCountLines()))}
    </p>
  );
}
