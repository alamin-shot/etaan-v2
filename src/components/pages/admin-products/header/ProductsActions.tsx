import { Button, buttonClasses } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { parseProductParams } from "@/lib/admin/products/parse-product-params";
import {
  productsHref,
  productsSearch,
} from "@/lib/admin/products/products-href";
import { requirePermission } from "@/lib/admin/require-permission";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import type { ProductsViewProps } from "@/types/components/pages/admin-products";

// "Export CSV" (the current filters; a file download, not a page) and "New product", each only
// for the roles that may use it.
export async function ProductsActions({ searchParams }: ProductsViewProps) {
  const query = parseProductParams(await searchParams);
  const [staff, { products: t }] = await Promise.all([
    requirePermission("products.view", productsHref(query, query.page)),
    getDictionary("admin"),
  ]);
  return (
    <div className="flex flex-wrap items-center gap-3">
      {staff.permissions.includes("products.export") ? (
        <a
          href={`/admin/api/products/export${productsSearch(query)}`}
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
      {staff.permissions.includes("products.create") ? (
        <Button
          href="/admin/products/new"
          size="sm"
          iconLeft={<Icon name="plus" />}
        >
          {t.new}
        </Button>
      ) : null}
    </div>
  );
}
