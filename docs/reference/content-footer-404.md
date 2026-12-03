# Content pages · Footer · 404

## Shopping guide (`/pages/shopping-guide`)
- One long page with **anchor sections** (`#link-exchange-returns`, `#link-shipping-deliveries`, `#link-how-to-buy`, `#link-payment`). The footer links deep into the anchors.
- Topics: how to buy, account vs guest, payment methods, BNPL, shipping times, exchange and returns (in-store and online), product care, cancellations and defective items.
- Ours: `/content/pages/{slug}` with structured blocks and `faq?[]` ✔. Anchor links need stable block ids: G-18.

## Other content pages linked
- About us, Contact us, **Retail stores** (store locator), and privacy/terms (`/pages/privacy-policy-...`).
- Ours: content pages ✔. Store locator: G-14.

## Footer
- Newsletter block ("be the first to know" + email + sign-up).
- Two link columns: (1) Shopping guide, Log in/Sign up, Exchange & returns, Shipping & deliveries, How to buy, Payment; (2) About, Retail stores, Contact.
- Copyright line, plus an a11y helper note ("choosing a selection results in a full page refresh").
- No social icon row was seen in the footer (Instagram is linked from the home community block).
- Ours: `layout/Footer` ✔ + `LocaleSwitcher footer` ✔. Newsletter: G-06.

## 404
- Returns a real **HTTP 404** status with the title "404 Not Found". The page keeps the full header, footer and cart, and shows product suggestions (a recommendations rail).
- Ours: `not-found.tsx` (shared ErrorView) ✔. Adding a "popular products" rail needs cached data: G-18.
