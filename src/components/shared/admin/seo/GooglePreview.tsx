import type { GooglePreviewProps } from "@/types/components/shared/admin-seo";

// How a page may look in a Google result (L4, D-278): site, address, title, two lines of text.
export function GooglePreview({
  siteName,
  url,
  title,
  description,
  t,
}: GooglePreviewProps) {
  return (
    <figure className="flex flex-col gap-3 rounded-card border border-border bg-bg-subtle p-4">
      <figcaption className="text-xs font-medium tracking-wide text-fg-muted uppercase">
        {t.previewLabel}
      </figcaption>
      <div className="flex min-w-0 flex-col gap-0.5 rounded-control bg-bg p-4">
        <p className="text-sm">{siteName}</p>
        <p className="truncate text-xs text-fg-muted">{url}</p>
        <p className="text-info mt-1 line-clamp-1 text-lg">{title}</p>
        <p className="line-clamp-2 text-sm text-fg-muted">{description}</p>
      </div>
      <p className="text-xs text-fg-muted">{t.previewNote}</p>
    </figure>
  );
}
