import { UploadProgress } from "@/components/shared/admin/media/UploadProgress";
import { Button } from "@/components/ui/button";
import { fill } from "@/lib/text/fill";
import type { VideoUploadTileProps } from "@/types/components/shared/admin-media";

// A video on its way, or why it did not get there.
export function VideoUploadTile({ upload, onStop, t }: VideoUploadTileProps) {
  const { name, percent, error } = upload;
  return (
    <div className="flex flex-col gap-2 rounded-control border border-border p-4 text-sm">
      {error ? (
        <p role="alert" className="text-danger">
          {fill(t.errors[error], { name })}
        </p>
      ) : (
        <>
          <UploadProgress
            label={fill(t.uploading, { name, percent: String(percent) })}
            percent={percent}
          />
          <p className="text-fg-muted">{t.stay}</p>
        </>
      )}
      <Button
        type="button"
        size="sm"
        variant="ghost"
        className="w-fit"
        onClick={onStop}
      >
        {error ? t.tryAgain : t.stop}
      </Button>
    </div>
  );
}
