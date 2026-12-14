"use client";

import { Suspense } from "react";

import { ProductGalleryView } from "./ProductGalleryView";
import { SelectedGallery } from "./SelectedGallery";
import type { ProductGalleryProps } from "@/types/components/pages/product";

// The page is static, so its HTML holds the first colour (same size, so nothing shifts) and the
// browser then shows the colour from the URL (§13.3).
export function ProductGallery(props: ProductGalleryProps) {
  return (
    <Suspense fallback={<ProductGalleryView {...props} />}>
      <SelectedGallery {...props} />
    </Suspense>
  );
}
