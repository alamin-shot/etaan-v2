import "server-only";

import { cacheTags } from "@/lib/cache/cache-tags";
import { moduleWrite } from "@/lib/server-functions/routes/module-write";
import {
  menuBackSchema,
  menuPartSchema,
  menuWriteSchema,
} from "@/validations/api/admin/shop-menu-schemas";
import type { ServerRoute } from "@/types/server-functions/server-call";

const common = {
  module: "shopMenu",
  permission: "content.edit",
  result: menuPartSchema,
  tags: () => [cacheTags.nav()],
} as const;

// The shop's menu and footer links (BACKEND-ADMIN §25).
export const STAFF_MENU_ROUTES: readonly ServerRoute[] = [
  moduleWrite({
    ...common,
    method: "PUT",
    pattern: "/content/menu/:part",
    body: menuWriteSchema,
  }),
  moduleWrite({
    ...common,
    method: "POST",
    pattern: "/content/menu/:part/back",
    body: menuBackSchema,
  }),
];
