import Image from "next/image";

import type { ProductCardMediaProps } from "@/types/components/shared/product-card";

// 4:5 image (the box is reserved, so nothing shifts). On devices with a mouse the second photo
// fades in on hover (reference §17.3); phones never download it (display:none + lazy).
export function ProductCardMedia({
  product,
  sizes,
  priority,
}: ProductCardMediaProps) {
  return (
    <div className="group/media relative aspect-4/5 overflow-hidden bg-image-frame">
      <Image
        src={product.image.src}
        alt={product.image.alt}
        fill
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        className="object-cover"
      />
      {product.hoverImage ? (
        <Image
          src={product.hoverImage.src}
          alt=""
          fill
          sizes={sizes}
          className="hidden object-cover opacity-0 transition-opacity duration-300 group-hover/card:opacity-100 pointer-fine:block"
        />
      ) : null}
    </div>
  );
}
