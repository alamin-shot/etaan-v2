import { DensityToggle } from "./DensityToggle";
import { Button, buttonClasses } from "@/components/ui/button";
import type { ProductsHeaderProps } from "@/types/components/pages/admin-products";

// Heading, row height, "Export CSV" (the current filters; a file download, not a page) and
// "New product".
export function ProductsHeader({
  t,
  exportHref,
  canExport,
  canCreate,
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
      {canCreate ? (
        <Button href="/admin/products/new" size="sm">
          {t.new}
        </Button>
      ) : null}
    </div>
  );
}
