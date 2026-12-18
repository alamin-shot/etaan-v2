import Image from "next/image";

import type { ProductThumbProps } from "@/types/components/pages/admin-products";

// 48 px product photo (the first colour, front). Decorative: the name is in the next column.
export function ProductThumb({ row }: ProductThumbProps) {
  return (
    <Image
      src={row.image.src}
      alt=""
      width={48}
      height={64}
      sizes="48px"
      className="h-16 w-12 bg-bg-subtle object-cover"
    />
  );
}
