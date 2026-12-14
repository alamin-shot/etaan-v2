"use client";

import { useState } from "react";

import { QuantityStepper } from "@/components/ui/quantity-stepper";
import type { PreviewSectionContentProps } from "@/types/components/pages/dev-ui";

// Dev-only demo leaf: holds the value so the stepper can be tried.
export function QuantityDemo({ copy }: PreviewSectionContentProps) {
  const [value, setValue] = useState(1);
  const labels = {
    quantity: copy.quantity,
    decrease: copy.decrease,
    increase: copy.increase,
  };
  return (
    <div className="flex flex-wrap items-center gap-4">
      <QuantityStepper
        value={value}
        max={3}
        onChange={setValue}
        labels={labels}
      />
      <QuantityStepper
        value={value}
        max={3}
        onChange={setValue}
        labels={labels}
        variant="compact"
      />
      <QuantityStepper
        value={1}
        max={3}
        onChange={setValue}
        labels={labels}
        disabled
      />
    </div>
  );
}
