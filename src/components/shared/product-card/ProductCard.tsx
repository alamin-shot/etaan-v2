import Link from "next/link";

import { ProductCardBadges } from "./ProductCardBadges";
import { ProductCardMedia } from "./ProductCardMedia";
import { PriceTag } from "@/components/ui/price-tag";
import { cn } from "@/lib/cn";
import type { ProductCardProps } from "@/types/components/shared/product-card";

// One product in a grid or rail (reference §4, §17.3). No hooks, so it renders on the server and
// inside client lists (Load more). The whole card is one link; the name is its accessible text.
export function ProductCard({
  product,
  locale,
  labels,
  sizes,
  priority,
  imageOnly,
}: ProductCardProps) {
  return (
    <article className="group/card relative flex flex-col gap-2">
      <div className="relative">
        <ProductCardMedia product={product} sizes={sizes} priority={priority} />
        <ProductCardBadges product={product} labels={labels} />
      </div>
      <div className={cn("flex flex-col gap-1 px-1", imageOnly && "sr-only")}>
        <h3 className="text-sm leading-snug">
          <Link
            href={`/${locale}/p/${product.slug}`}
            className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-focus"
          >
            {product.name}
          </Link>
        </h3>
        {product.fitLabel ? (
          <p className="text-xs text-fg-muted">{product.fitLabel}</p>
        ) : null}
        <PriceTag
          amount={product.price.amount}
          compareAt={product.compareAtPrice?.amount}
          locale={locale}
          srLabels={labels.price}
        />
      </div>
    </article>
  );
}
