import { adminRequest } from "@/lib/admin/http/admin-request";
import {
  adminAnnouncementSchema,
  adminContentPageSchema,
  adminSizeGuideSchema,
} from "@/validations/api/admin/content-schemas";
import { adminHomeSchema } from "@/validations/api/admin/home-schemas";
import type {
  AdminAnnouncement,
  AdminHomeWrite,
  AdminSizeGuide,
  ContentPageWrite,
} from "@/types/api/admin/content";

// Content services (BACKEND-ADMIN §10): /content/* only.
export const saveHome = (data: AdminHomeWrite) =>
  adminRequest({ method: "PUT", url: "/content/home", data }, adminHomeSchema);

export const saveAnnouncement = (data: AdminAnnouncement) =>
  adminRequest(
    { method: "PUT", url: "/content/announcement", data },
    adminAnnouncementSchema,
  );

export const saveContentPage = (slug: string, data: ContentPageWrite) =>
  adminRequest(
    { method: "PUT", url: `/content/pages/${slug}`, data },
    adminContentPageSchema,
  );

export const saveSizeGuide = (data: AdminSizeGuide) =>
  adminRequest(
    { method: "PUT", url: `/content/size-guides/${data.id}`, data },
    adminSizeGuideSchema,
  );
