import { RowLink } from "@/components/shared/admin";
import { mediaUseHref } from "@/lib/admin/media/media-use-href";
import type { MediaUsesProps } from "@/types/components/pages/admin-media";

// Links to everything that shows the photo.
export function MediaUses({ uses, t }: MediaUsesProps) {
  if (!uses.length) return <span>{t.notUsed}</span>;
  return (
    <div>
      <span>{t.usedAt}</span>
      <ul className="text-sm text-fg">
        {uses.map((use) => (
          <li key={`${use.type}-${use.id}`}>
            <RowLink href={mediaUseHref(use)}>{use.label}</RowLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
