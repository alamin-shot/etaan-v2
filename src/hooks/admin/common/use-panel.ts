"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";

import { LIST_PARAM } from "@/constants/admin/list";
import type { PanelState } from "@/types/hooks/admin-panel";

// The quick view beside a list lives in the address (?panel=id): Back closes it, a reload keeps it.
// `ids`: the rows of the list, for next and previous.
export function usePanel(ids: readonly string[] = []): PanelState {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [pending, startTransition] = useTransition();
  const id = params.get(LIST_PARAM.panel);
  const at = id ? ids.indexOf(id) : -1;
  const go = (next: string | null, way: "push" | "replace") => {
    const search = new URLSearchParams(params.toString());
    if (next) search.set(LIST_PARAM.panel, next);
    else search.delete(LIST_PARAM.panel);
    const query = search.toString();
    const url = `/${pathname.slice(1)}${query ? `?${query}` : ""}` as const;
    startTransition(() => router[way](url, { scroll: false }));
  };
  const step = (by: 1 | -1) => {
    const next = at < 0 ? undefined : ids[at + by];
    return next ? () => go(next, "replace") : undefined;
  };
  return {
    id,
    pending,
    open: (next) => go(next, id ? "replace" : "push"),
    close: () => go(null, "replace"),
    next: step(1),
    previous: step(-1),
  };
}
