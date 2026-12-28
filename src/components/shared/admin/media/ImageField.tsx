"use client";

import Image from "next/image";

import { PhotoDropZone } from "./PhotoDropZone";
import { UploadTile } from "./UploadTile";
import { FormAlert, TextField } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { useImageField } from "@/hooks/admin/common/use-image-field";
import type { ImageFieldProps } from "@/types/components/shared/admin-media";

// One picture with its alt text: a banner, a tile, a category.
export function ImageField({
  name,
  label,
  hint,
  kind,
  withoutAlt = false,
  t,
}: ImageFieldProps) {
  const { image, uploads, pick, dismiss, remove, error } = useImageField(
    name,
    kind,
  );
  return (
    <div role="group" aria-label={label} className="flex flex-col gap-3">
      <p className="text-sm font-medium">{label}</p>
      {image ? (
        <>
          <Image
            src={image.url}
            alt=""
            width={image.width}
            height={image.height}
            sizes="(min-width: 640px) 320px, 90vw"
            className="h-44 w-full rounded-control bg-bg-subtle object-contain"
          />
          {withoutAlt ? null : (
            <TextField
              name={`${name}.alt`}
              label={t.alt}
              hint={t.altHint}
              required
            />
          )}
          <Button
            type="button"
            size="sm"
            variant="ghost"
            className="w-fit"
            onClick={remove}
          >
            {t.remove}
          </Button>
        </>
      ) : (
        <PhotoDropZone
          label={label}
          hint={hint ?? t.drop}
          disabled={uploads.some(({ stage }) => stage !== "failed")}
          single
          onPick={pick}
        />
      )}
      {uploads.length ? (
        <ul>
          {uploads.map((upload) => (
            <UploadTile
              key={upload.key}
              upload={upload}
              onDismiss={dismiss}
              t={{ photos: t }}
            />
          ))}
        </ul>
      ) : null}
      {error ? <FormAlert tone="error">{error}</FormAlert> : null}
    </div>
  );
}
