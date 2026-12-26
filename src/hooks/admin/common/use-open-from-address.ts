"use client";

import { useEffect } from "react";

import { useListParams } from "@/hooks/admin/common/use-list-params";

// "New" in the top bar goes to a list with ?add=1: its form opens, and the address is clean again.
export function useOpenFromAddress(open: () => void, on = true) {
  const { value, set } = useListParams();
  const asked = on && value("add") === "1";
  useEffect(() => {
    if (!asked) return;
    open();
    set("add", "");
    // Only when the address asks for it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [asked]);
}
