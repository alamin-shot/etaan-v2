import type { z } from "zod";

import type {
  adminAnnouncementSchema,
  adminContentPageSchema,
  adminHomeSchema,
  adminSizeGuideSchema,
  contentPageWriteSchema,
} from "@/validations/api/admin/content-schemas";

export type AdminHome = z.infer<typeof adminHomeSchema>;
export type AdminHomeSection = AdminHome["sections"][number];
export type AdminAnnouncement = z.infer<typeof adminAnnouncementSchema>;
export type AdminContentPage = z.infer<typeof adminContentPageSchema>;
export type ContentPageWrite = z.infer<typeof contentPageWriteSchema>;
export type AdminSizeGuide = z.infer<typeof adminSizeGuideSchema>;
