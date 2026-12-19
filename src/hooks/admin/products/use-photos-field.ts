"use client";

import { useFieldArray, useFormContext } from "react-hook-form";

import { PHOTO_LIMITS } from "@/constants/admin/media";
import { usePhotoUploads } from "@/hooks/admin/products/use-photo-uploads";
import type { ProductFormValues } from "@/types/forms/admin-product";
import type { EditorChoices } from "@/types/hooks/admin-product-editor";
import type {
  PhotoGroup,
  PhotosFieldState,
} from "@/types/hooks/admin-product-photos";

// The Photos tab (L1, D-264): one group per chosen colour, in shop order. The order inside a
// colour is the order in the form's list; the first one is the main photo.
export function usePhotosField(choices: EditorChoices): PhotosFieldState {
  const { control, formState } = useFormContext<ProductFormValues>();
  const { fields, append, move, remove } = useFieldArray({
    control,
    name: "photos",
  });
  const photoUploads = usePhotoUploads((photo) => append(photo));
  const indexesOf = (colour: string) =>
    fields.flatMap((field, index) => (field.colour === colour ? [index] : []));

  const groups: PhotoGroup[] = choices.chosenColours.map(({ value, label }) => {
    const indexes = indexesOf(value);
    const uploads = photoUploads.uploads.filter((u) => u.colour === value);
    const busy = uploads.filter((u) => u.stage !== "failed").length;
    return {
      colour: value,
      label,
      photos: indexes.map((index, i) => ({
        id: fields[index]?.id ?? String(index),
        index,
        url: fields[index]?.url ?? "",
        isFirst: i === 0,
        isLast: i === indexes.length - 1,
      })),
      uploads,
      full: indexes.length + busy >= PHOTO_LIMITS.perColour,
    };
  });

  // The photo next to this one in its own colour (other colours' photos sit in between).
  const neighbour = (index: number, step: -1 | 1) => {
    const indexes = indexesOf(fields[index]?.colour ?? "");
    return indexes[indexes.indexOf(index) + step];
  };

  return {
    groups,
    add: (colour, files) => {
      const group = groups.find((g) => g.colour === colour);
      const used =
        (group?.photos.length ?? 0) +
        (group?.uploads.filter((u) => u.stage !== "failed").length ?? 0);
      photoUploads.add(colour, files, PHOTO_LIMITS.perColour - used);
    },
    shift: (index, step) => {
      const target = neighbour(index, step);
      if (target !== undefined) move(index, target);
    },
    makeMain: (index) => {
      const [first] = indexesOf(fields[index]?.colour ?? "");
      if (first !== undefined && first !== index) move(index, first);
    },
    remove,
    dismiss: photoUploads.dismiss,
    error:
      formState.errors.photos?.message ??
      formState.errors.photos?.root?.message,
  };
}
