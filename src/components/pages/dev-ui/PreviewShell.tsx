import type { PreviewShellProps } from "@/types/components/pages/dev-ui";

export function PreviewShell({ copy, children }: PreviewShellProps) {
  return (
    <div className="mx-auto max-w-page px-gutter py-8">
      <header className="mb-8 border-b border-border pb-4">
        <h1 className="text-3xl font-bold">{copy.title}</h1>
        <p className="text-sm text-fg-muted">{copy.note}</p>
      </header>
      <div className="flex flex-col gap-12">{children}</div>
    </div>
  );
}
