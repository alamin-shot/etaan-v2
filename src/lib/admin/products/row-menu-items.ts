import type { DropdownItem } from "@/types/components/ui/menu";
import type {
  AdminProductsText,
  ProductTableRow,
} from "@/types/components/pages/admin-products";
import type { HasPermission } from "@/types/hooks/admin-list";

// The ⋯ menu of one product (D-277): what this role may do with it. Delete only for a draft that
// was never published (D-257); an archived product has no Archive.
export function rowMenuItems(
  row: ProductTableRow,
  can: HasPermission,
  t: AdminProductsText["rowActions"],
): DropdownItem[] {
  const items: DropdownItem[] = [{ id: "edit", label: t.edit }];
  if (can("products.create"))
    items.push({ id: "duplicate", label: t.duplicate });
  if (can("products.edit") && row.status !== "archived")
    items.push({ id: "archive", label: t.archive });
  if (can("products.delete") && row.deletable)
    items.push({ id: "delete", label: t.delete, danger: true });
  return items;
}
