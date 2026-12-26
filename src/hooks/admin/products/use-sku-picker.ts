"use client";

import { useState } from "react";

import { skuId } from "@/lib/catalog/sku-id";
import type { AdminProductRow } from "@/types/api/admin/products";
import type {
  SkuChoice,
  SkuPickerProps,
} from "@/types/components/shared/admin-product";

const service = () => import("@/services/admin/products");

// A product first, then its colours and sizes with today's stock. The product stays open, so
// another size is one more click.
export function useSkuPicker({
  chosen,
  colours,
  allowEmpty = false,
}: SkuPickerProps) {
  const [product, setProduct] = useState<AdminProductRow | null>(null);
  const [choices, setChoices] = useState<SkuChoice[] | null>(null);
  const colourName = (code: string) =>
    colours.find(({ value }) => value === code)?.label ?? code;
  const open = async (row: AdminProductRow) => {
    setProduct(row);
    setChoices(null);
    const result = await (await service()).getProduct(row.id);
    const stock = result.ok ? result.data.stock : [];
    setChoices(
      stock.map(({ colour, size, qty }) => ({
        skuId: skuId(row.id, colour, size),
        productId: row.id,
        name: row.name,
        options: `${colourName(colour)} · ${size}`,
        image: row.image?.src ?? null,
        price: row.price.amount,
        stock: qty,
      })),
    );
  };
  return {
    product,
    open,
    loading: product !== null && choices === null,
    choices: (choices ?? []).filter(({ stock }) => allowEmpty || stock > 0),
    isChosen: (id: string) => chosen.includes(id),
  };
}
