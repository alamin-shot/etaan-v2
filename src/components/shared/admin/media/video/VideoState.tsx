import { VideoPreview } from "./VideoPreview";
import { UploadProgress } from "@/components/shared/admin/media/UploadProgress";
import { FormAlert } from "@/components/shared/form";
import type { VideoStateProps } from "@/types/components/shared/admin-media";

// An uploaded video: still being prepared, not usable, or both versions to look at.
export function VideoState({ video, t }: VideoStateProps) {
  if (video.status === "failed")
    return (
      <FormAlert tone="error">
        {t.problems[video.problem ?? "failed"]}
      </FormAlert>
    );
  if (video.status === "processing" || !video.desktop || !video.mobile)
    return (
      <div className="flex flex-col gap-2 rounded-control border border-border p-4 text-sm">
        <UploadProgress label={t.processing} />
        <p className="text-fg-muted">{t.processingHint}</p>
      </div>
    );
  return (
    <div className="grid items-start gap-5 md:grid-cols-2">
      <VideoPreview label={t.desktop} cut={video.desktop} />
      <VideoPreview label={t.mobile} cut={video.mobile} />
    </div>
  );
}
