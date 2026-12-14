import Image from "next/image";
import Link from "next/link";

import type { TileGridProps } from "@/types/components/shared/content-sections";

// "Shop by category": image tiles with a caption, 2 columns on phones, 3 on tablets, 6 on desktop.
export function TileGrid({ section, locale }: TileGridProps) {
  return (
    <section className="flex flex-col gap-4 px-gutter">
      <h2 className="text-lg font-bold caps">{section.title}</h2>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {section.tiles.map((tile) => (
          <li key={tile.href}>
            <Link
              href={`/${locale}${tile.href}`}
              className="group flex flex-col gap-2"
            >
              <span className="relative block aspect-4/5 overflow-hidden bg-image-frame">
                <Image
                  src={tile.image.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
                />
              </span>
              <span className="text-sm font-bold caps">{tile.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
