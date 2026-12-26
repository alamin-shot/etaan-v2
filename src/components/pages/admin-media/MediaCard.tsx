import Image from "next/image";

import { DeleteMedia } from "./DeleteMedia";
import { MediaUses } from "./MediaUses";
import { Card } from "@/components/ui/card";
import { uiText } from "@/lib/admin/ui-text";
import { formatLongDate } from "@/lib/date/format-long-date";
import { fill } from "@/lib/text/fill";
import type { MediaCardProps } from "@/types/components/pages/admin-media";

// One photo, its size and day, and where it shows. Only an unused one can be deleted.
export function MediaCard({ item, canDelete, admin, t }: MediaCardProps) {
  const { id, url, width, height, alt, uploadedAt, uses } = item;
  return (
    <Card
      variant="outlined"
      padding="none"
      className="flex h-full flex-col overflow-hidden"
    >
      <Image
        src={url}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 1536px) 16vw, (min-width: 1024px) 22vw, (min-width: 640px) 33vw, 50vw"
        className="aspect-3/4 w-full bg-bg-subtle object-cover"
      />
      <div className="flex flex-1 flex-col items-start gap-1 p-3 text-xs text-fg-muted">
        <span>{fill(t.size, { width, height })}</span>
        <span>{fill(t.uploaded, { date: formatLongDate(uploadedAt) })}</span>
        <MediaUses uses={uses} t={t} />
        {canDelete && !uses.length ? (
          <DeleteMedia id={id} t={t} ui={uiText(admin)} />
        ) : null}
      </div>
    </Card>
  );
}
