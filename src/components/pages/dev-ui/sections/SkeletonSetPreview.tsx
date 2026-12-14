import { PreviewRow } from "@/components/pages/dev-ui/PreviewRow";
import {
  CartSkeleton,
  ListSkeleton,
  ProductDetailSkeleton,
  ProductGridSkeleton,
} from "@/components/shared/skeleton";

export function SkeletonSetPreview() {
  return (
    <>
      <PreviewRow label="ProductGridSkeleton count={4}">
        <ProductGridSkeleton count={4} className="w-full" />
      </PreviewRow>
      <PreviewRow label="ProductDetailSkeleton">
        <ProductDetailSkeleton className="w-full" />
      </PreviewRow>
      <PreviewRow label="CartSkeleton count={2}">
        <CartSkeleton count={2} className="w-full" />
      </PreviewRow>
      <PreviewRow label="ListSkeleton count={3}">
        <ListSkeleton count={3} className="w-full max-w-md" />
      </PreviewRow>
    </>
  );
}
