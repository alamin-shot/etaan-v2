import Image from "next/image";

import type { ProductThumbProps } from "@/types/components/shared/admin-product";

// 48 px product photo (the main photo); an empty box while a draft has none. Decorative: the name is in the next column.
export function ProductThumb({ row }: ProductThumbProps) {
  if (!row.image) {
    return (
      <span
        aria-hidden="true"
        className="block h-16 w-12 rounded-control bg-bg-subtle"
      />
    );
  }
  return (
    <Image
      src={row.image.src}
      alt=""
      width={48}
      height={64}
      sizes="48px"
      loading={row.eager ? "eager" : "lazy"}
      className="h-16 w-12 max-w-none rounded-control bg-bg-subtle object-cover"
    />
  );
}
