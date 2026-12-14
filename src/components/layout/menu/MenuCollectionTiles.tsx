import Image from "next/image";
import Link from "next/link";

import type { MenuCollectionTilesProps } from "@/types/components/layout/navigation";

// Three image tiles under an audience's links (D-139): New in, Best sellers, Sale. Images load
// lazily, only when the menu opens and the tab is shown.
export function MenuCollectionTiles({
  tiles,
  locale,
}: MenuCollectionTilesProps) {
  if (tiles.length === 0) return null;
  return (
    <ul className="grid grid-cols-3 gap-2 md:gap-4">
      {tiles.map((tile) => (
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
                sizes="(min-width: 768px) 15vw, 30vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
              />
            </span>
            <span className="text-xs font-bold caps">{tile.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
