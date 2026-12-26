import type { AdminCategoryDetail } from "@/types/api/admin/categories";
import type { SelectOption } from "@/types/components/ui/menu";
import type { AdminMessages } from "@/types/forms/admin";
import type { CategoryFormValues } from "@/types/forms/admin-category";

export type CategoryEditorViewProps = {
  params?: Promise<{ path: string[] }>;
};

export type CategoryFieldsProps = {
  category: AdminCategoryDetail | null;
  groups: SelectOption[];
  sizeSets: string[];
  /** Google preview: the brand and the shop address as Google shows it (L4). */
  seo: { siteName: string; url: string };
  /** Category pictures are switched on (D-312). */
  withImage: boolean;
  t: AdminMessages;
};

export type CategoryFormProps = CategoryFieldsProps & {
  initial: CategoryFormValues;
  canSave: boolean;
};
