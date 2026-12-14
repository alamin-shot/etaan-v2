import Link from "next/link";

import { RailCarousel } from "./RailCarousel";
import { ProductCard } from "@/components/shared/product-card";
import { cn } from "@/lib/cn";
import type { ProductRailProps } from "@/types/components/shared/product-card";

const RAIL_SIZES = "(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 45vw";

// A titled, swipeable row of product cards (home, landing, "You may also like"). The cards are
// server-rendered HTML inside the client carousel.
export function ProductRail({
  title,
  products,
  locale,
  labels,
  carouselLabels,
  viewAll,
  headingLevel = 2,
  hideTitle = false,
}: ProductRailProps) {
  if (products.length === 0) return null;
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const items = products.map((product) => ({
    id: product.id,
    content: (
      <ProductCard
        product={product}
        locale={locale}
        labels={labels}
        sizes={RAIL_SIZES}
      />
    ),
  }));
  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-baseline justify-between gap-4">
        <Heading
          className={cn("text-lg font-bold caps", hideTitle && "sr-only")}
        >
          {title}
        </Heading>
        {viewAll ? (
          <Link
            href={`/${locale}${viewAll.href}`}
            className="ml-auto text-sm underline"
          >
            {viewAll.label}
          </Link>
        ) : null}
      </div>
      <RailCarousel
        label={title}
        items={items}
        labels={carouselLabels}
        locale={locale}
      />
    </section>
  );
}
