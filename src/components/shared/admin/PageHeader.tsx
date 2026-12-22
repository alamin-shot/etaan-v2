import type { PageHeaderProps } from "@/types/components/shared/admin-panel";

// The top of an admin page: h1, an optional grey line, and its buttons or filters.
export function PageHeader({ title, description, children }: PageHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
      <div className="min-w-0 sm:max-w-2/3">
        <h1 className="text-xl font-bold">{title}</h1>
        {description ? (
          <p className="text-sm text-fg-muted">{description}</p>
        ) : null}
      </div>
      {children}
    </div>
  );
}
