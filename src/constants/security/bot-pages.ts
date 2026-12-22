// Pages with BotID's Deep check (D-117, D-297): sign-in, the checkout screens that send a phone code
// or place the order, and staff sign-in. BotID protects an address, and calls are posted to the page.
export const DEEP_BOT_PAGES = [
  "/login",
  "/checkout/payment",
  "/checkout/review",
  "/admin/login",
] as const;

// Calls with the Basic check that can start on any page: the bag drawer's checkout, the footer form.
export const BASIC_BOT_CALLS = [
  "/checkout/sessions",
  "/newsletter/subscribe",
] as const;
