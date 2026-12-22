import { adminRequest } from "@/lib/admin/http/admin-request";
import { adminPageSeoSchema } from "@/validations/api/admin/page-seo-schemas";
import type {
  PageSeoUpdate,
  SeoPageId,
  SeoPageType,
} from "@/types/api/admin/page-seo";

// Page SEO service (L4, D-278): /admin/api/seo/pages/* only.
export const updatePageSeo = (
  type: SeoPageType,
  id: SeoPageId,
  body: PageSeoUpdate,
) =>
  adminRequest(
    { method: "PUT", url: `/seo/pages/${type}/${id}`, data: body },
    adminPageSeoSchema,
  );
