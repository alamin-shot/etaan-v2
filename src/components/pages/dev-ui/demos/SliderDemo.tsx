"use client";

import { useState } from "react";

import { PreviewRow } from "@/components/pages/dev-ui/PreviewRow";
import { RangeSlider, Slider } from "@/components/ui/slider";
import { formatMoney } from "@/lib/money/format-money";
import type { PreviewMoreProps } from "@/types/components/pages/dev-ui";

// Dev-only demo leaf. Prices are whole Taka in poisha (D-197); step 100 Taka.
export function SliderDemo({ more, locale }: PreviewMoreProps) {
  const [range, setRange] = useState<[number, number]>([50_000, 300_000]);
  const [discount, setDiscount] = useState(20);
  return (
    <div className="flex max-w-md flex-col gap-6">
      <PreviewRow label="RangeSlider">
        <RangeSlider
          label={more.price}
          min={0}
          max={500_000}
          step={10_000}
          value={range}
          onChange={setRange}
          formatValue={(v) => formatMoney(v, locale)}
          thumbLabels={{ min: more.minPrice, max: more.maxPrice }}
          className="w-full"
        />
      </PreviewRow>
      <PreviewRow label="Slider">
        <Slider
          label={more.discount}
          min={0}
          max={70}
          step={5}
          value={discount}
          onChange={setDiscount}
          formatValue={(v) => `${v}%`}
          className="w-full"
        />
      </PreviewRow>
    </div>
  );
}
