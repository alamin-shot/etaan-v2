import { RowLink } from "@/components/shared/admin";
import { productEditorHref } from "@/lib/admin/products/editor-values";
import type { MediaItem } from "@/types/api/admin/media";
import type { MediaUsesProps } from "@/types/components/pages/admin-media";

const hrefOf = ({ type, id }: MediaItem["uses"][number]) =>
  type === "product"
    ? productEditorHref(id)
    : type === "category"
      ? (`/admin/categories/${id}` as const)
      : "/admin/content/home";

// Links to everything that shows the photo.
export function MediaUses({ uses, t }: MediaUsesProps) {
  if (!uses.length) return <span>{t.notUsed}</span>;
  return (
    <div>
      <span>{t.usedAt}</span>
      <ul className="text-sm text-fg">
        {uses.map((use) => (
          <li key={`${use.type}-${use.id}`}>
            <RowLink href={hrefOf(use)}>{use.label}</RowLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
