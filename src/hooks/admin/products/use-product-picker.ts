"use client";

import { useRef, useState } from "react";

import { useDebouncedCallback } from "@/hooks/common/use-debounced-callback";
import type { AdminProductRow } from "@/types/api/admin/products";
import type { ProductPickerProps } from "@/types/components/shared/admin-product";

const DELAY_MS = 300;
const service = () => import("@/services/admin/search");

// Search the catalogue by name and pick one; only the last text counts.
export function useProductPicker({ chosen, onPick }: ProductPickerProps) {
  const latest = useRef(0);
  const [text, setText] = useState("");
  const [status, setStatus] = useState<"idle" | "busy" | "done" | "failed">(
    "idle",
  );
  const [found, setFound] = useState<AdminProductRow[]>([]);
  const run = useDebouncedCallback(async (query: string, ticket: number) => {
    if (query.length < 2) return;
    const result = await (await service()).searchProducts(query);
    if (ticket !== latest.current) return;
    setFound(result.ok ? result.data.items : []);
    setStatus(result.ok ? "done" : "failed");
  }, DELAY_MS);
  const search = (value: string) => {
    latest.current += 1;
    setText(value);
    setFound([]);
    setStatus(value.trim().length < 2 ? "idle" : "busy");
    run(value.trim(), latest.current);
  };
  return {
    text,
    status,
    search,
    results: found.filter(({ id }) => !chosen.includes(id)),
    pick: (row: AdminProductRow) => {
      onPick(row);
      search("");
    },
  };
}
