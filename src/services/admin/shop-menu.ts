import { adminRequest } from "@/lib/admin/http/admin-request";
import { menuPartSchema } from "@/validations/api/admin/shop-menu-schemas";
import type { MenuPartId, MenuWrite } from "@/types/admin/shop-menu";

// The shop's menu and footer links (BACKEND-ADMIN §25): /content/menu only.
export const saveMenu = (part: MenuPartId, data: MenuWrite) =>
  adminRequest(
    { method: "PUT", url: `/content/menu/${part}`, data },
    menuPartSchema,
  );

export const menuBack = (part: MenuPartId, version: number) =>
  adminRequest(
    {
      method: "POST",
      url: `/content/menu/${part}/back`,
      data: { version },
    },
    menuPartSchema,
  );
