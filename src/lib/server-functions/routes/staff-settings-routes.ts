import "server-only";

import { cacheTags } from "@/lib/cache/cache-tags";
import { moduleWrite } from "@/lib/server-functions/routes/module-write";
import {
  deliveryWriteSchema,
  settingsSchema,
  storeWriteSchema,
} from "@/validations/api/admin/settings-schemas";
import type { ServerRoute } from "@/types/server-functions/server-call";

const common = {
  module: "settings",
  method: "PATCH",
  permission: "settings.edit",
  result: settingsSchema,
} as const;

// Shop settings (BACKEND-ADMIN §3); the shop's cached copy refreshes in the background.
export const STAFF_SETTINGS_ROUTES: readonly ServerRoute[] = [
  moduleWrite({
    ...common,
    pattern: "/settings/store",
    body: storeWriteSchema,
    tags: () => [cacheTags.settings("store")],
  }),
  moduleWrite({
    ...common,
    pattern: "/settings/delivery",
    body: deliveryWriteSchema,
    tags: () => [cacheTags.settings("delivery")],
  }),
];
