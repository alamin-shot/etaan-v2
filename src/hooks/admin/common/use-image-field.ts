"use client";

import { useController } from "react-hook-form";

import { usePhotoUploads } from "@/hooks/admin/products/use-photo-uploads";
import type { ImageFieldState } from "@/types/components/shared/admin-media";
import type { FormImage } from "@/types/forms/admin-image";

const isImage = (value: unknown): value is FormImage =>
  typeof value === "object" && value !== null && "url" in value;

// One picture of the surrounding <Form>: upload a file, or remove it. A new file replaces the old one
// and keeps its alt text.
export function useImageField(name: string): ImageFieldState {
  const { field, fieldState } = useController({ name });
  const image = isImage(field.value) ? field.value : null;
  const { uploads, add, dismiss } = usePhotoUploads(
    ({ mediaId, url, width, height }) =>
      field.onChange({ mediaId, url, width, height, alt: image?.alt ?? "" }),
  );
  return {
    image,
    uploads,
    pick: (files) => add(name, files.slice(0, 1), 1),
    dismiss,
    remove: () => field.onChange(null),
    error: fieldState.error?.message,
  };
}
