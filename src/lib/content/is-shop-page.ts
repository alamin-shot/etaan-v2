import "server-only";

import { isModuleOn } from "@/lib/admin/modules/is-module-on";
import { isSlug } from "@/lib/catalog/is-slug";
import { isContentPage } from "@/lib/content/is-content-page";

// May /<slug> be a page: one of the seven, or one staff added (the backend knows which exist)?
export const isShopPage = (slug: string) =>
  isContentPage(slug) || (isModuleOn("contentTools") && isSlug(slug));
