// Campaign tags; everything else in a URL (order and checkout ids, searches, returnTo) stays here.
const KEPT = /^(utm_[a-z_]+|gclid)$/;

// The address we report: without ids of orders and without private parameters.
export function safePageUrl(href: string) {
  const url = new URL(href);
  const path = url.pathname
    .replace(/^\/order\/[^/]+/, "/order/:id")
    .replace(/^\/account\/orders\/[^/]+/, "/account/orders/:id");
  const kept = new URLSearchParams(
    [...url.searchParams].filter(([name]) => KEPT.test(name)),
  ).toString();
  return `${url.origin}${path}${kept ? `?${kept}` : ""}`;
}
