import type { PreviewSectionProps } from "@/types/components/pages/dev-ui";

// Shows the same content in a light and a dark panel; dark tokens apply inside data-theme="dark".
export function PreviewSection({
  id,
  title,
  copy,
  children,
}: PreviewSectionProps) {
  return (
    <section aria-labelledby={`${id}-title`} data-preview={id}>
      <h2 id={`${id}-title`} className="mb-4 text-xl font-bold">
        {title}
      </h2>
      <div className="grid grid-cols-1 gap-px border border-border bg-border lg:grid-cols-2">
        <div data-theme="light" className="flex flex-col gap-6 p-6">
          <p className="text-2xs caps text-fg-muted">{copy.light}</p>
          {children}
        </div>
        <div data-theme="dark" className="flex flex-col gap-6 p-6">
          <p className="text-2xs caps text-fg-muted">{copy.dark}</p>
          {children}
        </div>
      </div>
    </section>
  );
}
