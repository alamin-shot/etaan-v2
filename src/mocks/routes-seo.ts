import {
  getAdminPageSeo,
  getPublicPageSeo,
  listAdminPageSeo,
  putAdminPageSeo,
} from "@/mocks/admin/seo/page-seo-handlers";
import type { MockRoute } from "@/types/mocks/handler";

// Page SEO (L4, D-278): the staff editor and the shop's one cached read.
export const SEO_ROUTES: MockRoute[] = [
  { method: "GET", pattern: "/content/page-seo", handler: getPublicPageSeo },
  { method: "GET", pattern: "/admin/seo/pages", handler: listAdminPageSeo },
  {
    method: "GET",
    pattern: "/admin/seo/pages/:type/:id",
    handler: getAdminPageSeo,
  },
  {
    method: "PUT",
    pattern: "/admin/seo/pages/:type/:id",
    handler: putAdminPageSeo,
  },
];
