import Image from "next/image";
import Link from "next/link";

import { PriceTag } from "@/components/ui/price-tag";
import type { SuggestedProductsProps } from "@/types/components/features/search";

// Reference §17.6: a list with the photo on the left on phones, a 3 × 2 grid from md.
export function SuggestedProducts({
  title,
  locale,
  items,
  price,
}: SuggestedProductsProps) {
  if (items.length === 0) return null;
  return (
    <section className="md:col-start-2">
      <h2 className="border-b border-border-strong pb-2 text-sm font-bold caps">
        {title}
      </h2>
      <ul className="grid gap-4 pt-4 md:grid-cols-3">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              href={`/${locale}/p/${item.slug}`}
              className="group flex gap-4 text-sm md:flex-col md:gap-2"
            >
              <Image
                src={item.image.src}
                alt=""
                width={item.image.width}
                height={item.image.height}
                sizes="(min-width: 768px) 180px, 80px"
                className="h-auto w-20 shrink-0 bg-image-frame md:w-full"
              />
              <span className="flex flex-col gap-1">
                <span className="group-hover:underline">{item.name}</span>
                <PriceTag
                  amount={item.price.amount}
                  compareAt={item.compareAtPrice?.amount}
                  locale={locale}
                  srLabels={price}
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
