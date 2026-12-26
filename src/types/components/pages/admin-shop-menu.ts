import type { MenuPart, ShopMenuText } from "@/types/admin/shop-menu";
import type { AdminUiText } from "@/types/components/shared/admin-editor";
import type { FilterOption } from "@/types/components/shared/admin-filters";
import type { MenuFormValues } from "@/types/forms/admin-shop-menu";

/** What every link field needs. */
export type MenuTexts = { targets: FilterOption[]; t: ShopMenuText };

export type MenuFormProps = MenuTexts & {
  part: MenuPart;
  canSave: boolean;
  ui: AdminUiText;
};

export type MenuLinksProps = MenuTexts & { name: string; max: number };
export type MenuLinkFieldsProps = MenuTexts & { path: string };
export type MenuColumnsProps = MenuTexts & { footer: boolean };
export type MenuColumnFieldsProps = MenuTexts & {
  path: string;
  canHide: boolean;
};
export type MenuPreviewProps = { t: ShopMenuText };
export type MenuPreviewLinksProps = { links: MenuFormValues["top"] };
export type MenuBackProps = {
  part: Pick<MenuPart, "id" | "version">;
  t: ShopMenuText;
  ui: AdminUiText;
};
