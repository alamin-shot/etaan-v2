import type { NotificationItem } from "@/types/api/admin/notifications";
import type { AdminMessages } from "@/types/forms/admin";
import type { OfficeText } from "@/types/forms/admin-office";

type Texts = { t: OfficeText["notifications"]; today: AdminMessages["today"] };

export type NotificationBellProps = Texts;

export type NotificationRowProps = Texts & {
  item: NotificationItem;
  onOpen: () => void;
};
