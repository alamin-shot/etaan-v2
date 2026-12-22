"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";

import { DEFAULT_EDITOR_TAB } from "@/constants/admin/products";
import type {
  EditorTab,
  EditorTabState,
} from "@/types/hooks/admin-product-editor";

// The editor tab lives in the URL (`?tab=`, plan 17 §7). Changing it replaces the address in
// place: no server round trip, so the form keeps every unsaved value.
export function useEditorTab(tabs: readonly EditorTab[]): EditorTabState {
  const pathname = usePathname();
  const params = useSearchParams();
  const asked = params.get("tab");
  const tab = tabs.find((id) => id === asked) ?? DEFAULT_EDITOR_TAB;
  const [first] = useState(tab);
  return {
    tab,
    first,
    setTab: (id) => {
      const next = new URLSearchParams(params.toString());
      if (id === DEFAULT_EDITOR_TAB) next.delete("tab");
      else next.set("tab", id);
      const query = next.toString();
      window.history.replaceState(
        null,
        "",
        query ? `${pathname}?${query}` : pathname,
      );
    },
  };
}
