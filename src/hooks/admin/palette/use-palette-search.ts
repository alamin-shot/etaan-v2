"use client";

import { useRef, useState } from "react";

import { usePermission } from "@/hooks/admin/common/use-permission";
import { useDebouncedCallback } from "@/hooks/common/use-debounced-callback";
import { orderItems, productItems } from "@/lib/admin/palette-items";
import type { PaletteSearch, PaletteSearchState } from "@/types/admin/palette";
import type { AdminMessages } from "@/types/forms/admin";

const DELAY_MS = 300;
const MIN_LENGTH = 3;
const IDLE: PaletteSearchState = { items: [], status: "idle" };
const service = () => import("@/services/admin/search");

// Orders and products for the Ctrl K search (D-310), as far as this role may see them. Orders are
// found by number or phone, so only a text with a digit asks for them. Only the last text counts.
export function usePaletteSearch(t: AdminMessages): PaletteSearch {
  const can = usePermission();
  const latest = useRef(0);
  const [state, setState] = useState(IDLE);
  const wants = (text: string) => ({
    orders: text.length >= MIN_LENGTH && /\d/.test(text) && can("orders.view"),
    products: text.length >= MIN_LENGTH && can("products.view"),
  });
  const run = useDebouncedCallback(async (text: string, ticket: number) => {
    const { orders, products } = wants(text);
    if (!orders && !products) return;
    const { searchOrders, searchProducts } = await service();
    const [found, goods] = await Promise.all([
      orders ? searchOrders(text) : null,
      products ? searchProducts(text) : null,
    ]);
    if (ticket !== latest.current) return;
    const failed = found?.ok === false || goods?.ok === false;
    setState({
      status: failed ? "failed" : "done",
      items: [
        ...(found?.ok ? orderItems(found.data.items, t) : []),
        ...(goods?.ok ? productItems(goods.data.items, t) : []),
      ],
    });
  }, DELAY_MS);
  return {
    ...state,
    search: (query) => {
      const text = query.trim();
      const { orders, products } = wants(text);
      latest.current += 1;
      setState(orders || products ? { items: [], status: "searching" } : IDLE);
      run(text, latest.current);
    },
  };
}
