const ID = "[a-zA-Z0-9_-]{1,120}";
const page = (path: string) => new RegExp(`^/admin/${path}$`);

// The pages of each part: unknown addresses (real 404) while the part is off.
export const ADMIN_SWITCH_PAGES = [
  { module: "settings", pattern: page("settings(/delivery)?") },
  { module: "staff", pattern: page("(staff|invite)") },
  { module: "customers", pattern: page(`customers(/${ID})?`) },
  { module: "returns", pattern: page(`returns(/${ID})?`) },
  { module: "discounts", pattern: page(`discounts(/flash-sales)?(/${ID})?`) },
  {
    module: "content",
    pattern: page(
      "content(/(home|announcement|(pages|size-guides)/[a-z0-9-]{1,60}))?",
    ),
  },
  { module: "reports", pattern: page("reports(/export)?") },
  // Plan 25 (D-319).
  { module: "orderDesk", pattern: page("orders/(new|export)") },
  {
    module: "billing",
    pattern: page(
      `(billing(/(payments(/export)?|invoices|payouts(/${ID})?))?|orders/invoices|settings/invoice)`,
    ),
  },
  {
    module: "delivery",
    pattern: page("(delivery(/parcels)?|orders/(labels|unfinished))"),
  },
  {
    module: "purchasing",
    pattern: page(`((purchases|suppliers)(/${ID})?|stock/(history|count))`),
  },
  {
    module: "productTools",
    pattern: page(
      `(products/import|products/${ID}/labels|collections(/${ID})?)`,
    ),
  },
  { module: "media", pattern: page("media") },
  { module: "expenses", pattern: page("expenses") },
  { module: "account", pattern: page("account") },
  // Plan 26 (D-322).
  { module: "shopMenu", pattern: page("content/menu") },
  { module: "productChanges", pattern: page("products/changes") },
  { module: "repeating", pattern: page("expenses/repeating") },
  { module: "arrange", pattern: page("products/arrange") },
  { module: "roles", pattern: page(`staff/roles(/${ID})?`) },
  { module: "tasks", pattern: page("tasks") },
  { module: "messages", pattern: page("settings/messages") },
  { module: "lists", pattern: page("settings/lists") },
  { module: "listTools", pattern: page("(bin|export/[a-z-]{1,40})") },
] as const;
