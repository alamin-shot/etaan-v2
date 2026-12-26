import "server-only";

import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { staffData } from "@/lib/admin/staff-data";
import { settingsSchema } from "@/validations/api/admin/settings-schemas";
import { adminProductListSchema } from "@/validations/api/admin/product-schemas";
import { staffListSchema } from "@/validations/api/admin/staff-account-schemas";
import type { FirstStep } from "@/types/admin/overview";

// What a new shop still needs, worked out from what is already saved. Only parts that are on.
export async function firstSteps(): Promise<FirstStep[]> {
  const get = "GET" as const;
  const [settings, products, staff] = await Promise.all([
    isModuleOn("settings")
      ? staffData({ method: get, path: "/admin/settings" }, settingsSchema)
      : null,
    staffData({ method: get, path: "/admin/products" }, adminProductListSchema),
    isModuleOn("staff")
      ? staffData({ method: get, path: "/admin/staff" }, staffListSchema)
      : null,
  ]);
  const steps: FirstStep[] = [];
  if (settings?.ok) {
    const { store, delivery } = settings.data;
    steps.push(
      {
        id: "contact",
        href: "/admin/settings",
        done: Boolean(store.phone && store.email && store.address),
      },
      {
        id: "delivery",
        href: "/admin/settings/delivery",
        done: delivery.zones.every(({ fee }) => fee > 0),
      },
    );
  }
  if (products.ok)
    steps.push({
      id: "product",
      href: "/admin/products/new",
      done: products.data.summary.active > 0,
    });
  if (staff?.ok)
    steps.push({
      id: "staff",
      href: "/admin/staff",
      done: staff.data.items.length > 1,
    });
  return steps;
}
