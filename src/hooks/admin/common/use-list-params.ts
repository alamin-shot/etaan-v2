"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";

import { LIST_PARAM } from "@/constants/admin/list";
import { nextSort, parseSort } from "@/lib/admin/list/parse-sort";
import type { ListParamsState } from "@/types/hooks/admin-list";

// Admin list view state lives in the URL (§13): filters, sort and page. Changes use
// router.replace (no history spam), keep the other params, and go back to page 1 unless the page
// itself changes. `pending` is true until the server sends the new rows.
export function useListParams(): ListParamsState {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [pending, startTransition] = useTransition();
  const update = (changes: Record<string, string | null>) => {
    const next = new URLSearchParams(params.toString());
    for (const [name, value] of Object.entries(changes)) {
      if (value) next.set(name, value);
      else next.delete(name);
    }
    next.delete(LIST_PARAM.panel);
    if (!(LIST_PARAM.page in changes)) next.delete(LIST_PARAM.page);
    const query = next.toString();
    const url = `/${pathname.slice(1)}${query ? `?${query}` : ""}` as const;
    startTransition(() => router.replace(url, { scroll: false }));
  };
  const sort = parseSort(params.get(LIST_PARAM.sort));
  return {
    pending,
    sort,
    value: (name) => params.get(name) ?? "",
    set: (name, value) => update({ [name]: value || null }),
    toggleSort: (id) => update({ [LIST_PARAM.sort]: nextSort(sort, id) }),
    clear: (names) =>
      update(Object.fromEntries(names.map((name) => [name, null]))),
  };
}
