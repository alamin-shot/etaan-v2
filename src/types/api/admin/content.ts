import type { z } from "zod";

import type {
  adminAnnouncementSchema,
  adminContentPageSchema,
  adminSizeGuideSchema,
  contentPageWriteSchema,
} from "@/validations/api/admin/content-schemas";
import type {
  adminHomeSchema,
  adminHomeWriteSchema,
} from "@/validations/api/admin/home-schemas";

export type AdminHomeWrite = z.infer<typeof adminHomeWriteSchema>;
export type AdminHomeWriteSection = AdminHomeWrite["sections"][number];
export type AdminHome = z.infer<typeof adminHomeSchema>;
export type AdminHomeSection = AdminHome["sections"][number];
export type AdminAnnouncement = z.infer<typeof adminAnnouncementSchema>;
export type AdminContentPage = z.infer<typeof adminContentPageSchema>;
export type ContentPageWrite = z.infer<typeof contentPageWriteSchema>;
export type AdminSizeGuide = z.infer<typeof adminSizeGuideSchema>;
