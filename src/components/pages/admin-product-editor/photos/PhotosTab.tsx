"use client";

import { ColourPhotos } from "@/components/pages/admin-product-editor/photos/ColourPhotos";
import { FormAlert } from "@/components/shared/form";
import { usePhotosField } from "@/hooks/admin/products/use-photos-field";
import type { PhotosTabProps } from "@/types/components/pages/admin-product-photos";

// Photos per colour, in shop order (L1, D-264): upload, order, main photo, alt text, remove.
export function PhotosTab({ choices, t }: PhotosTabProps) {
  const field = usePhotosField(choices);
  const p = t.photos;
  if (field.groups.length === 0) {
    return <p className="text-sm text-fg-muted">{p.noColours}</p>;
  }
  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm text-fg-muted">{p.hint}</p>
      {field.error ? <FormAlert tone="error">{field.error}</FormAlert> : null}
      {field.groups.map((group) => (
        <ColourPhotos key={group.colour} group={group} field={field} t={t} />
      ))}
    </div>
  );
}
