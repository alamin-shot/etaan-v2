import { UploadProgress } from "./UploadProgress";
import { Button } from "@/components/ui/button";
import { fill } from "@/lib/text/fill";
import type { UploadTileProps } from "@/types/components/shared/admin-media";

// A picked file on its way: preparing, uploading with progress, or why it failed.
export function UploadTile({ upload, onDismiss, t }: UploadTileProps) {
  const p = t.photos;
  const name = upload.name;
  if (upload.error) {
    return (
      <li className="flex flex-col gap-2 rounded-control border border-danger p-4 text-sm">
        <p role="alert">{fill(p.errors[upload.error], { name })}</p>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          className="w-fit"
          onClick={() => onDismiss(upload.key)}
        >
          {p.dismiss}
        </Button>
      </li>
    );
  }
  const label =
    upload.stage === "preparing"
      ? fill(p.preparing, { name })
      : fill(p.uploading, { name, percent: String(upload.percent) });
  return (
    <li className="flex flex-col gap-2 rounded-control border border-border p-4 text-sm">
      <UploadProgress
        label={label}
        percent={upload.stage === "uploading" ? upload.percent : undefined}
      />
    </li>
  );
}
