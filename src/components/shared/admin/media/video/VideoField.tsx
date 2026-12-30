"use client";

import { VideoState } from "./VideoState";
import { VideoUploadTile } from "./VideoUploadTile";
import { PhotoDropZone } from "@/components/shared/admin/media/PhotoDropZone";
import { TextField } from "@/components/shared/form";
import { Button } from "@/components/ui/button";
import { VIDEO_INPUT_TYPES } from "@/constants/admin/video";
import { useVideoField } from "@/hooks/admin/video/use-video-field";
import type { VideoFieldProps } from "@/types/components/shared/admin-media";

// One video for computers and phones (D-344): the backend makes both versions of it.
export function VideoField({ name, t }: VideoFieldProps) {
  const { video, upload, pick, stop, remove } = useVideoField(name);
  return (
    <div role="group" aria-label={t.label} className="flex flex-col gap-3">
      <p className="text-sm font-medium">{t.label}</p>
      {video ? (
        <>
          <VideoState video={video} t={t} />
          <TextField
            name={`${name}.alt`}
            label={t.alt}
            hint={t.altHint}
            required
          />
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
      ) : null}
      {!video && !upload ? (
        <PhotoDropZone
          label={t.add}
          hint={t.hint}
          accept={VIDEO_INPUT_TYPES}
          icon="video"
          disabled={false}
          single
          onPick={pick}
        />
      ) : null}
      {upload ? <VideoUploadTile upload={upload} onStop={stop} t={t} /> : null}
    </div>
  );
}
