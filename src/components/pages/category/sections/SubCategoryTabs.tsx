import { TabLinks } from "@/components/ui/tabs";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getCategoryCached } from "@/services/catalog/get-category-cached";
import type { SubCategoryTabsProps } from "@/types/components/pages/category";

// Text tabs that are real links (reference §17.5): "All" + this category's children; a leaf shows
// its siblings instead (its parent's children), so shoppers can move sideways.
export async function SubCategoryTabs({
  category,
  locale,
}: SubCategoryTabsProps) {
  const t = await getDictionary(locale, "catalog");
  const self = category.category;
  let parent = category;
  if (category.children.length === 0) {
    const parentPath = self.path.slice(0, -1).join("/");
    const result = parentPath
      ? await getCategoryCached(parentPath, locale)
      : null;
    if (!result?.ok) return null;
    parent = result.data;
  }
  if (parent.children.length === 0) return null;
  const items = [{ ...parent.category, name: t.all }, ...parent.children].map(
    (item) => ({
      id: item.id,
      label: item.name,
      href: `/${locale}${item.href}` as const,
    }),
  );
  return (
    <TabLinks
      label={t.subCategories}
      items={items}
      value={self.id}
      className="scrollbar-none overflow-x-auto"
    />
  );
}
