import { z } from "zod";

import { NOTIFICATION_KINDS } from "@/constants/admin/notifications";
import { isoDateTimeSchema } from "@/validations/api/common-schemas";

// GET /admin/notifications (BACKEND-ADMIN §18): the newest 20 this person may see.
export const notificationsSchema = z.object({
  unread: z.int().nonnegative(),
  items: z
    .array(
      z.object({
        id: z.string().min(1).max(120),
        kind: z.enum(NOTIFICATION_KINDS),
        /** The order, product, return or payout it is about. */
        targetId: z.string().min(1).max(120),
        /** Its number or name. */
        label: z.string().max(200),
        at: isoDateTimeSchema,
        unread: z.boolean(),
      }),
    )
    .max(20),
});

// POST /admin/notifications/read: everything up to the newest one that was shown.
export const notificationsReadSchema = z.object({ upTo: isoDateTimeSchema });
