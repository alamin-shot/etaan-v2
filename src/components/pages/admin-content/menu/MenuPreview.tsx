"use client";

import { MenuPreviewLinks } from "./MenuPreviewLinks";
import { FieldCard } from "@/components/shared/admin/editor";
import { useMenuPreview } from "@/hooks/admin/content/use-menu-preview";
import type { MenuPreviewProps } from "@/types/components/pages/admin-shop-menu";

// What customers will read: hidden links and columns are left out.
export function MenuPreview({ t }: MenuPreviewProps) {
  const { top, columns, sale } = useMenuPreview();
  return (
    <FieldCard title={t.preview} description={t.previewHint}>
      <div className="flex flex-col gap-5 rounded-control bg-bg-subtle p-4 text-sm">
        {top.length ? <MenuPreviewLinks links={top} /> : null}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {columns.map(({ title, links }, index) => (
            <div key={index}>
              <p className="pb-1 text-xs caps text-fg-muted">{title}</p>
              <MenuPreviewLinks links={links} />
            </div>
          ))}
        </div>
        {sale.length ? (
          <div className="font-semibold text-sale">
            <MenuPreviewLinks links={sale} />
          </div>
        ) : null}
      </div>
    </FieldCard>
  );
}
