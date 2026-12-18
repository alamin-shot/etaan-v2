import { DensityToggle } from "./DensityToggle";
import { buttonClasses } from "@/components/ui/button";
import type { ProductsHeaderProps } from "@/types/components/pages/admin-products";

// Heading, row height and "Export CSV" (the current filters; a file download, not a page).
export function ProductsHeader({
  t,
  exportHref,
  canExport,
}: ProductsHeaderProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <h1 className="me-auto text-2xl font-bold">{t.heading}</h1>
      <DensityToggle t={t} />
      {canExport ? (
        <a
          href={exportHref}
          download
          className={buttonClasses({
            variant: "outline",
            size: "sm",
            fullWidth: false,
          })}
        >
          {t.export}
        </a>
      ) : null}
    </div>
  );
}
