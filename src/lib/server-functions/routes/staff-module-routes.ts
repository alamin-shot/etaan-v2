import "server-only";

import { STAFF_ACCOUNT_ROUTES } from "@/lib/server-functions/routes/staff-account-routes";
import { STAFF_ARRANGE_ROUTES } from "@/lib/server-functions/routes/staff-arrange-routes";
import { STAFF_BILLING_ROUTES } from "@/lib/server-functions/routes/staff-billing-routes";
import { STAFF_CONTENT_ROUTES } from "@/lib/server-functions/routes/staff-content-routes";
import { STAFF_CUSTOMER_ROUTES } from "@/lib/server-functions/routes/staff-customer-routes";
import { STAFF_DELIVERY_ROUTES } from "@/lib/server-functions/routes/staff-delivery-routes";
import { STAFF_DISCOUNT_ROUTES } from "@/lib/server-functions/routes/staff-discount-routes";
import { STAFF_PROMO_ROUTES } from "@/lib/server-functions/routes/staff-promo-routes";
import { STAFF_ITEM_ROUTES } from "@/lib/server-functions/routes/staff-item-routes";
import { STAFF_LIST_ROUTES } from "@/lib/server-functions/routes/staff-list-routes";
import { STAFF_ME_ROUTES } from "@/lib/server-functions/routes/staff-me-routes";
import { STAFF_MENU_ROUTES } from "@/lib/server-functions/routes/staff-menu-routes";
import { STAFF_NOTE_ROUTES } from "@/lib/server-functions/routes/staff-note-routes";
import { STAFF_OFFICE_ROUTES } from "@/lib/server-functions/routes/staff-office-routes";
import { STAFF_ROLE_ROUTES } from "@/lib/server-functions/routes/staff-role-routes";
import { STAFF_TASK_ROUTES } from "@/lib/server-functions/routes/staff-task-routes";
import { STAFF_MESSAGE_ROUTES } from "@/lib/server-functions/routes/staff-message-routes";
import { STAFF_PRIVACY_ROUTES } from "@/lib/server-functions/routes/staff-privacy-routes";
import { STAFF_REPEATING_ROUTES } from "@/lib/server-functions/routes/staff-repeating-routes";
import { STAFF_ORDER_DESK_ROUTES } from "@/lib/server-functions/routes/staff-order-desk-routes";
import { STAFF_OWN_CONTENT_ROUTES } from "@/lib/server-functions/routes/staff-own-content-routes";
import { STAFF_PRODUCT_CHANGE_ROUTES } from "@/lib/server-functions/routes/staff-product-change-routes";
import { STAFF_PRODUCT_TOOLS_ROUTES } from "@/lib/server-functions/routes/staff-product-tools-routes";
import { STAFF_PURCHASING_ROUTES } from "@/lib/server-functions/routes/staff-purchasing-routes";
import { STAFF_RETURN_ROUTES } from "@/lib/server-functions/routes/staff-return-routes";
import { STAFF_SETTINGS_ROUTES } from "@/lib/server-functions/routes/staff-settings-routes";
import { STAFF_VIDEO_ROUTES } from "@/lib/server-functions/routes/staff-video-routes";
import type { ServerRoute } from "@/types/server-functions/server-call";

// The parts of plans 24 to 26 that wait for the backend; each row answers 404 while its part is off.
export const STAFF_MODULE_ROUTES: readonly ServerRoute[] = [
  ...STAFF_SETTINGS_ROUTES,
  ...STAFF_ACCOUNT_ROUTES,
  ...STAFF_CONTENT_ROUTES,
  ...STAFF_VIDEO_ROUTES,
  ...STAFF_CUSTOMER_ROUTES,
  ...STAFF_DISCOUNT_ROUTES,
  ...STAFF_PROMO_ROUTES,
  ...STAFF_RETURN_ROUTES,
  // Plan 25.
  ...STAFF_ORDER_DESK_ROUTES,
  ...STAFF_BILLING_ROUTES,
  ...STAFF_DELIVERY_ROUTES,
  ...STAFF_PURCHASING_ROUTES,
  ...STAFF_PRODUCT_TOOLS_ROUTES,
  ...STAFF_OFFICE_ROUTES,
  ...STAFF_REPEATING_ROUTES,
  ...STAFF_ROLE_ROUTES,
  ...STAFF_TASK_ROUTES,
  ...STAFF_MESSAGE_ROUTES,
  ...STAFF_PRIVACY_ROUTES,
  ...STAFF_ME_ROUTES,
  // Plan 26.
  ...STAFF_ITEM_ROUTES,
  ...STAFF_LIST_ROUTES,
  ...STAFF_NOTE_ROUTES,
  ...STAFF_MENU_ROUTES,
  ...STAFF_ARRANGE_ROUTES,
  ...STAFF_OWN_CONTENT_ROUTES,
  ...STAFF_PRODUCT_CHANGE_ROUTES,
];
