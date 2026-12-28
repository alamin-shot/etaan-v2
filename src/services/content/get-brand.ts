import "server-only";

import { siteConfig } from "@/config/site/site";
import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { getStoreDetails } from "@/services/content/get-store-details";
import type { Brand } from "@/types/config/site";

// The shop's name, logo and tab icon as staff saved them (plan 27); ours while the part is off.
export async function getBrand(): Promise<Brand> {
  if (!isModuleOn("brand"))
    return { name: siteConfig.name, logo: null, icon: null };
  const { name, logo, icon } = await getStoreDetails();
  return {
    name: name || siteConfig.name,
    logo: logo ?? null,
    icon: icon ?? null,
  };
}
