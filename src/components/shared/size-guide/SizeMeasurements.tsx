"use client";

import { useId } from "react";

import { MeasurementTable } from "./MeasurementTable";
import { Swatch } from "@/components/ui/swatch";
import { useSelectedSize } from "@/hooks/size-guide/use-selected-size";
import type { SizeMeasurementsProps } from "@/types/components/shared/size-guide";

// Size buttons (a radio group: arrow keys move between sizes) and the table for the chosen one.
export function SizeMeasurements(props: SizeMeasurementsProps) {
  const { guide, labels } = props;
  const { selected, select } = useSelectedSize(guide);
  const id = useId();
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 border-b border-border pb-6">
        <p id={id} className="font-bold">
          {labels.selectSize}
        </p>
        <div
          role="radiogroup"
          aria-labelledby={id}
          className="flex flex-wrap gap-2"
        >
          {guide.sizes.map((size) => (
            <Swatch
              key={size.code}
              variant="pill"
              name={`size-guide${id}`}
              value={size.code}
              label={size.label}
              checked={size.code === selected?.code}
              onChange={() => select(size.code)}
            />
          ))}
        </div>
      </div>
      {selected ? <MeasurementTable {...props} size={selected} /> : null}
    </div>
  );
}
