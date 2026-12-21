import Image from "next/image";

import { TextField } from "@/components/shared/form";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import type { PhotoTileProps } from "@/types/components/pages/admin-product-photos";

// One saved photo: thumbnail, its alt text, and the order / main / remove controls.
export function PhotoTile({ photo, field, t }: PhotoTileProps) {
  const p = t.photos;
  return (
    <li className="flex flex-col gap-2">
      <div className="relative aspect-[4/5] overflow-hidden rounded-control bg-bg-subtle">
        <Image
          src={photo.url}
          alt=""
          fill
          loading={photo.index === 0 ? "eager" : "lazy"}
          sizes="(min-width: 1024px) 200px, (min-width: 640px) 45vw, 90vw"
          className="object-cover"
        />
        {photo.isFirst ? (
          <Badge className="absolute start-2 top-2">{p.main}</Badge>
        ) : null}
      </div>
      <TextField
        name={`photos.${photo.index}.alt`}
        label={p.alt}
        hint={p.altHint}
        required
      />
      <div className="flex flex-wrap gap-1">
        <IconButton
          label={p.moveEarlier}
          icon={<Icon name="chevron-left" />}
          variant="ghost"
          size="sm"
          disabled={photo.isFirst}
          onClick={() => field.shift(photo.index, -1)}
        />
        <IconButton
          label={p.moveLater}
          icon={<Icon name="chevron-right" />}
          variant="ghost"
          size="sm"
          disabled={photo.isLast}
          onClick={() => field.shift(photo.index, 1)}
        />
        <IconButton
          label={p.makeMain}
          icon={<Icon name="star" />}
          variant="ghost"
          size="sm"
          disabled={photo.isFirst}
          onClick={() => field.makeMain(photo.index)}
        />
        <IconButton
          label={p.remove}
          icon={<Icon name="trash" />}
          variant="ghost"
          size="sm"
          onClick={() => field.remove(photo.index)}
        />
      </div>
    </li>
  );
}
