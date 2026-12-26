import { adminRequest } from "@/lib/admin/http/admin-request";
import {
  adminContentPageSchema,
  adminSizeGuideSchema,
} from "@/validations/api/admin/content-schemas";
import type { GuideCreate, PageCreate } from "@/types/forms/admin-own-content";

// New pages and size guides (BACKEND-ADMIN §26).
export const createPage = (data: PageCreate, idempotencyKey: string) =>
  adminRequest(
    { method: "POST", url: "/content/pages", data, idempotencyKey },
    adminContentPageSchema,
  );

export const createSizeGuide = (data: GuideCreate, idempotencyKey: string) =>
  adminRequest(
    { method: "POST", url: "/content/size-guides", data, idempotencyKey },
    adminSizeGuideSchema,
  );
