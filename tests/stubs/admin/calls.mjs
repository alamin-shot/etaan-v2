import { ACCOUNTS } from "./accounts.mjs";
import { AUTH } from "./auth.mjs";
import { BILLING } from "./billing.mjs";
import { CONTENT } from "./content.mjs";
import { CUSTOMERS } from "./customers.mjs";
import { DELIVERY } from "./delivery.mjs";
import { DISCOUNTS } from "./discounts.mjs";
import { ITEMS } from "./items.mjs";
import { LISTS } from "./lists.mjs";
import { ME } from "./me.mjs";
import { NOTES } from "./notes.mjs";
import { OFFICE } from "./office.mjs";
import { ORDERS } from "./order-reads.mjs";
import { PRODUCT_CALLS } from "./products.mjs";
import { PRODUCT_TOOLS } from "./product-tools.mjs";
import { PURCHASES } from "./purchases.mjs";
import { REPORT_CALLS } from "./reports.mjs";
import { MESSAGES } from "./messages.mjs";
import { PRIVACY } from "./privacy.mjs";
import { ROLES } from "./roles.mjs";
import { TASKS } from "./tasks.mjs";
import { RETURNS } from "./returns.mjs";
import { ORDER_BILLING } from "./order-billing.mjs";
import { PAYOUTS } from "./payouts.mjs";
import { ORDER_ACTIONS } from "./order-actions.mjs";
import { ORDER_CREATE } from "./order-create.mjs";
import { ORDER_DESK } from "./order-desk.mjs";
import { ORDER_FOLLOW_UP } from "./order-follow-up.mjs";
import { OWN_CONTENT } from "./own-content.mjs";
import { OVERVIEW } from "./overview.mjs";
import { PRODUCT_CHANGES } from "./product-changes.mjs";
import { PRODUCT_DETAILS } from "./product-details.mjs";
import { REPEATING } from "./repeating.mjs";
import { SEO } from "./seo.mjs";
import { STOCK_ADJUST } from "./stock-adjust.mjs";
import { STOCK_TOOLS } from "./stock-tools.mjs";
import { SUPPLIERS } from "./suppliers.mjs";
import { UNFINISHED } from "./unfinished.mjs";
import { UPLOADS } from "./uploads.mjs";
import { VIDEOS } from "./videos.mjs";
import { WORKSPACE } from "./workspace.mjs";

// "/products/arrange" before "/products/:id".
const params = ([call]) => call.split(":").length;
// Every admin call the stub answers.
export const CALLS = Object.entries({
  ...AUTH,
  ...ACCOUNTS,
  ...PRODUCT_TOOLS,
  ...PRODUCT_CALLS,
  ...PRODUCT_CHANGES,
  ...PRODUCT_DETAILS,
  ...REPEATING,
  ...ROLES,
  ...TASKS,
  ...MESSAGES,
  ...PRIVACY,
  ...BILLING,
  ...ORDER_BILLING,
  ...PAYOUTS,
  ...DELIVERY,
  ...UNFINISHED,
  ...STOCK_TOOLS,
  ...STOCK_ADJUST,
  ...UPLOADS,
  ...VIDEOS,
  ...SUPPLIERS,
  ...PURCHASES,
  ...ORDER_CREATE,
  ...ORDER_DESK,
  ...ORDER_FOLLOW_UP,
  ...ORDERS,
  ...ORDER_ACTIONS,
  ...CUSTOMERS,
  ...OFFICE,
  ...ME,
  ...WORKSPACE,
  ...ITEMS,
  ...LISTS,
  ...OWN_CONTENT,
  ...NOTES,
  ...RETURNS,
  ...DISCOUNTS,
  ...CONTENT,
  ...REPORT_CALLS,
  ...SEO,
  ...OVERVIEW,
})
  .sort((a, b) => params(a) - params(b))
  .map(([call, answer]) => {
    const [method, pattern] = call.split(" ");
    const path = pattern.replace(/:(\w+)/g, "(?<$1>[^/]+)");
    return { method, answer, path: new RegExp(`^/admin${path}$`) };
  });
