import type { ShopMenuText } from "@/types/admin/shop-menu";

export const loadMenuFormSchema = async (t: ShopMenuText["errors"]) =>
  (
    await import("@/validations/admin/shop-menu-form-schema")
  ).createMenuFormSchema(t);
