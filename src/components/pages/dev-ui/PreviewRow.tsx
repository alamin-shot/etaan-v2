import type { PreviewRowProps } from "@/types/components/pages/dev-ui";

export function PreviewRow({ label, children }: PreviewRowProps) {
  return (
    <div className="flex flex-col gap-2">
      <p className="font-mono text-2xs text-fg-muted">{label}</p>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  );
}
