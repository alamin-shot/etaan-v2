import { siteConfig } from "@/config/site/site";
import { initials } from "@/lib/text/initials";
import type { AdminBrandProps } from "@/types/components/layout/admin";

// The brand's first letter on an amber tile, its name (site config, D-251) and "Admin".
export function AdminBrand({ t, centered = false }: AdminBrandProps) {
  return (
    <div
      className={
        centered
          ? "flex flex-col items-center gap-2 text-center"
          : "flex min-w-0 items-center gap-3"
      }
    >
      <span
        aria-hidden="true"
        className="flex size-9 shrink-0 items-center justify-center rounded-control border border-accent/30 bg-accent-soft font-bold text-accent"
      >
        {initials(siteConfig.name)}
      </span>
      <p className="min-w-0 text-sm font-semibold">
        <span className="block truncate">{siteConfig.name}</span>
        <span className="block text-2xs font-medium tracking-widest text-fg-muted uppercase">
          {t.shell.breadcrumbHome}
        </span>
      </p>
    </div>
  );
}
