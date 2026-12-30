import type { VideoPreviewProps } from "@/types/components/shared/admin-media";

// One version of a video to look at; it has no sound, so there is nothing to caption.
export function VideoPreview({ label, cut }: VideoPreviewProps) {
  return (
    <figure className="flex flex-col gap-2">
      <video
        key={cut.sources[0]?.src}
        aria-label={label}
        controls
        muted
        playsInline
        preload="metadata"
        className="h-44 w-full rounded-control bg-bg-subtle object-contain"
      >
        {cut.sources.map((source) => (
          <source key={source.src} {...source} />
        ))}
      </video>
      <figcaption className="text-xs text-fg-muted">{label}</figcaption>
    </figure>
  );
}
