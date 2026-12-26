import { adminRequest } from "@/lib/admin/http/admin-request";
import { notificationsSchema } from "@/validations/api/admin/notification-schemas";

// The bell (BACKEND-ADMIN §18).
export const getNotifications = () =>
  adminRequest({ method: "GET", url: "/notifications" }, notificationsSchema);

export const readNotifications = (upTo: string) =>
  adminRequest(
    { method: "POST", url: "/notifications/read", data: { upTo } },
    notificationsSchema,
  );
