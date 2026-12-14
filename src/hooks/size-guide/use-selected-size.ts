"use client";

import { useState } from "react";

import type { SizeGuide } from "@/types/api/catalog";
import type { SelectedSizeApi } from "@/types/hooks/size-guide";

// Which size's measurements are shown: visual state of one guide (§10.5). Like the reference it is
// not tied to the size chosen on the product page (D-169 A-6).
export function useSelectedSize(guide: SizeGuide): SelectedSizeApi {
  const [code, setCode] = useState<string>();
  const selected =
    guide.sizes.find((size) => size.code === code) ?? guide.sizes[0];
  return { selected, select: setCode };
}
