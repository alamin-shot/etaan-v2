import type { z } from "zod";

import type { notificationsSchema } from "@/validations/api/admin/notification-schemas";

export type Notifications = z.output<typeof notificationsSchema>;
export type NotificationItem = Notifications["items"][number];
