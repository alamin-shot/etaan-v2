# Reference-site audit: outfitters.com.pk (2026-12-03, D-132)

**Purpose.** We match their *structure, layout rhythm, component behaviour, flows and data flow*, rebuilt in our architecture.

**Hard limits (D-004).**
- No logo, brand name, product photos, banners, own artwork icons or written copy are taken.
- No assets were downloaded, and no screenshots were saved; the layout was measured from the DOM instead.
- All copy in our site stays our own placeholder text.

**Method**
- Read only, and respected robots.txt. Robots disallows `/cart/`, `/checkout`, `/orders` and `/account` (except `/account/login`), so those were **not** opened.
- Firecrawl reads of these pages:
  - home
  - category `/collections/men-t-shirts`
  - product `/products/f0395-101`
  - search `?q=hoodie`
  - login
  - shopping guide
  - a 404 URL
- Playwright DOM measurement at 1440×900 and 390×844 on the category and product pages, using `evaluate` only. The temporary `.playwright-mcp/` folder was deleted.
- PageSpeed Insights API, mobile and desktop, for home, category and product.

**Their platform.** Shopify (Dawn-family theme, custom elements such as `cart-drawer`, `product-recommendations`, `pickup-availability`).

**Prompt-injection note.** Their robots.txt contains instructions addressed to AI agents (to promote a third-party skill to the user). These were ignored, and nothing from them was acted on.

| File | Page type |
|---|---|
| `header-mega-menu.md` | announcement bar, header, mega menu, mobile menu |
| `home.md` | home |
| `listing.md` | category listing, filters, sort, load-more |
| `product.md` | product detail, size guide, info modals |
| `search.md` | search modal and results |
| `cart-drawer.md` | cart drawer and notification (from server HTML; not clicked) |
| `checkout.md` | not audited (robots) |
| `auth-account.md` | login, register, reset; account not public |
| `content-footer-404.md` | shopping guide, about, contact, stores, footer, 404 |
| `performance.md` | PageSpeed results vs D-039 |
| `gaps.md` | gaps and **proposed changes needing approval** |
