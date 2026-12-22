import type { SeoPageId } from "@/types/api/admin/page-seo";

// Where a page lives in the shop, and its editor in the admin (L4, D-278).
export const seoPagePath = (id: SeoPageId) => (id === "home" ? "" : `/${id}`);

export const pageSeoHref = (id: SeoPageId) => `/admin/seo/pages/${id}` as const;
