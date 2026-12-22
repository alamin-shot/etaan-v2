import type { AdminProductsText } from "@/types/components/pages/admin-products";
import type { BulkAction } from "@/types/components/shared/admin-list";
import type { HasPermission } from "@/types/hooks/admin-list";
import type { ProductBulkAction } from "@/types/hooks/admin-products";

// The buttons of the bulk bar for this role (plan 17 §1): publish, category, export, archive.
export function bulkActions(
  can: HasPermission,
  open: (action: ProductBulkAction) => void,
  exportHref: string,
  t: AdminProductsText,
): BulkAction[] {
  const button = (id: ProductBulkAction, danger?: true): BulkAction => ({
    id,
    label: t.bulk[id],
    danger,
    onSelect: () => open(id),
  });
  const canEdit = can("products.edit");
  return [
    ...(canEdit ? [button("publish"), button("setCategory")] : []),
    ...(can("products.export")
      ? [{ id: "export", label: t.exportSelected, href: exportHref }]
      : []),
    ...(canEdit ? [button("archive", true)] : []),
  ];
}
