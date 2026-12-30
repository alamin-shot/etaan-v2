import type { UploadProgressProps } from "@/types/components/shared/admin-media";

// What is happening to a file, and how far it is; without a percentage the bar just moves.
export function UploadProgress({ label, percent }: UploadProgressProps) {
  return (
    <>
      <p aria-live="polite" className="truncate">
        {label}
      </p>
      <progress
        max={100}
        value={percent}
        aria-label={label}
        className="h-1.5 w-full accent-primary"
      />
    </>
  );
}
