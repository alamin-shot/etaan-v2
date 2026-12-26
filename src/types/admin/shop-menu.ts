import type { z } from "zod";

import type { MENU_PARTS } from "@/constants/admin/shop-menu";
import type { Messages } from "@/types/i18n/messages";
import type {
  menuPartSchema,
  menuWriteSchema,
} from "@/validations/api/admin/shop-menu-schemas";

export type MenuPartId = (typeof MENU_PARTS)[number];
export type MenuPart = z.infer<typeof menuPartSchema>;
export type MenuWrite = z.infer<typeof menuWriteSchema>;
export type MenuLink = MenuPart["top"][number];
export type ShopMenuText = Messages["adminShopMenu"];
