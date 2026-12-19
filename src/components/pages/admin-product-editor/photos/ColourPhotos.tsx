import { AddPhotosButton } from "@/components/pages/admin-product-editor/photos/AddPhotosButton";
import { PhotoTile } from "@/components/pages/admin-product-editor/photos/PhotoTile";
import { UploadTile } from "@/components/pages/admin-product-editor/photos/UploadTile";
import { PHOTO_LIMITS } from "@/constants/admin/media";
import { fill } from "@/lib/text/fill";
import type { ColourPhotosProps } from "@/types/components/pages/admin-product-photos";

// One colour's photos: the tiles in order, uploads in progress, and "Add photos".
export function ColourPhotos({ group, field, t }: ColourPhotosProps) {
  const p = t.photos;
  const count = fill(p.count, {
    count: String(group.photos.length),
    max: String(PHOTO_LIMITS.perColour),
  });
  const empty = group.photos.length === 0 && group.uploads.length === 0;
  return (
    <fieldset className="flex flex-col gap-3 border-t border-border pt-4">
      <legend className="flex w-full items-baseline gap-2 text-base font-semibold">
        {group.label}
        <span className="text-sm font-normal text-fg-muted">{count}</span>
      </legend>
      {empty ? <p className="text-sm text-fg-muted">{p.empty}</p> : null}
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {group.photos.map((photo) => (
          <PhotoTile key={photo.id} photo={photo} field={field} t={t} />
        ))}
        {group.uploads.map((upload) => (
          <UploadTile
            key={upload.key}
            upload={upload}
            onDismiss={field.dismiss}
            t={t}
          />
        ))}
      </ul>
      <AddPhotosButton
        label={fill(p.add, { colour: group.label })}
        disabled={group.full}
        onPick={(files) => field.add(group.colour, files)}
      />
    </fieldset>
  );
}
