"use client";

import { ProductGalleryView } from "./ProductGalleryView";
import { useVariantParams } from "@/hooks/product/use-variant-params";
import type { ProductGalleryProps } from "@/types/components/pages/product";

// Shows the colour from ?colour= (reads the URL, so it sits inside Suspense).
export function SelectedGallery(props: ProductGalleryProps) {
  const { selection } = useVariantParams({ colours: props.colours, sizes: [] });
  return <ProductGalleryView {...props} colour={selection.colour} />;
}
