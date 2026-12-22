import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { requirePermission } from "@/lib/admin/require-permission";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// "New category", for roles that may create one.
export async function NewCategoryButton() {
  const [staff, t] = await Promise.all([
    requirePermission("categories.view", "/admin/categories"),
    getDictionary("admin"),
  ]);
  if (!staff.permissions.includes("categories.create")) return null;
  return (
    <Button
      href="/admin/categories/new"
      size="sm"
      iconLeft={<Icon name="plus" />}
    >
      {t.categories.new}
    </Button>
  );
}
