"use client";

import { useEffect, useState } from "react";

import { skuId } from "@/lib/catalog/sku-id";
import type { ExchangeFieldProps } from "@/types/components/pages/admin-order-returns";
import type { FilterOption } from "@/types/components/shared/admin-filters";

const service = () => import("@/services/admin/products");

// The other colours and sizes of this product that are in stock now; null while they load.
export function useExchangeOptions({
  line,
  colours,
}: Pick<ExchangeFieldProps, "line" | "colours">): FilterOption[] | null {
  const [options, setOptions] = useState<FilterOption[] | null>(null);
  const { product, skuId: current } = line;
  useEffect(() => {
    let active = true;
    const load = async () => {
      const result = await (await service()).getProduct(product.id);
      if (!active) return;
      const stock = result.ok ? result.data.stock : [];
      setOptions(
        stock
          .filter(({ qty }) => qty > 0)
          .map(({ colour, size }) => ({
            value: skuId(product.id, colour, size),
            label: `${colours.find((c) => c.value === colour)?.label ?? colour} · ${size}`,
          }))
          .filter(({ value }) => value !== current),
      );
    };
    void load();
    return () => {
      active = false;
    };
  }, [product.id, current, colours]);
  return options;
}
