"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { useAddToBag } from "@/hooks/cart/use-add-to-bag";
import { fill } from "@/lib/text/fill";
import { formatNumber } from "@/lib/text/format-number";
import type { AddToBagButtonProps } from "@/types/components/features/cart";

// "Add to bag" on the product page (L5). Without a size it only asks for one (no request). The
// message line keeps its height so nothing moves when it fills.
export function AddToBagButton({
  skuId,
  skuNow,
  soldOut,
  label,
  labels,
}: AddToBagButtonProps) {
  const { adding, errorCode, limit, add } = useAddToBag();
  const [askSize, setAskSize] = useState(false);
  const message = !skuId
    ? askSize
      ? labels.chooseSize
      : ""
    : errorCode === "QTY_LIMIT" && limit !== null
      ? fill(labels.qtyLimit, { max: formatNumber(limit) })
      : errorCode === "OUT_OF_STOCK"
        ? labels.soldOut
        : errorCode
          ? labels.failed
          : "";
  return (
    <div className="flex flex-col gap-2">
      <Button
        size="lg"
        fullWidth
        disabled={soldOut}
        loading={adding}
        loadingLabel={labels.adding}
        iconRight={<Icon name="bag" />}
        onClick={() => {
          const sku = skuNow();
          if (sku) void add(sku);
          else setAskSize(true);
        }}
      >
        {label}
      </Button>
      <p role="status" className="min-h-6 text-sm text-danger">
        {message}
      </p>
    </div>
  );
}
