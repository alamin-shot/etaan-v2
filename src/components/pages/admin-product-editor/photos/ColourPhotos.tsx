import { PhotoDropZone } from "@/components/pages/admin-product-editor/photos/PhotoDropZone";
import { PhotoTile } from "@/components/pages/admin-product-editor/photos/PhotoTile";
import { UploadTile } from "@/components/pages/admin-product-editor/photos/UploadTile";
import { Panel } from "@/components/shared/admin/Panel";
import { PHOTO_LIMITS } from "@/constants/admin/media";
import { fill } from "@/lib/text/fill";
import type { ColourPhotosProps } from "@/types/components/pages/admin-product-photos";

// One colour's photos: the tiles in order, uploads in progress, and the "add photos" tile.
export function ColourPhotos({ group, field, t }: ColourPhotosProps) {
  const p = t.photos;
  const count = fill(p.count, {
    count: String(group.photos.length),
    max: String(PHOTO_LIMITS.perColour),
  });
  const empty = group.photos.length === 0 && group.uploads.length === 0;
  return (
    <Panel
      id={`photos-${group.colour}`}
      title={group.label}
      description={empty ? `${count} · ${p.empty}` : count}
    >
      <ul className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 xl:grid-cols-4">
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
        <li>
          <PhotoDropZone
            label={fill(p.add, { colour: group.label })}
            hint={p.drop}
            disabled={group.full}
            onPick={(files) => field.add(group.colour, files)}
          />
        </li>
      </ul>
    </Panel>
  );
}
