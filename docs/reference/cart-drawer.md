# Cart drawer and notification

Seen in the server HTML of every page. **Not clicked**: we added nothing to their cart.

## Structure
- **Item-added notification:** a small popover with "Item added to your cart", View cart, Check out and Continue shopping (`cart-notification`).
- **Cart drawer** (right side, full height, overlay):
  - an "Added to your basket" header and line items (empty state: message, continue shopping, and "Have an account? Log in to check out faster");
  - the **total**;
  - the BNPL instalment line and BNPL explainer panel;
  - a **delivery-time note** ("orders may take 5 to 7 working days");
  - **Check out** and **View shopping basket**;
  - a **"You may also like"** rail inside the drawer.
- A full cart page exists at `/cart` (robots-disallowed; not opened).

## Mapping
| Theirs | Ours |
|---|---|
| Drawer + overlay | `Drawer right` + `CartDrawer` + `useCartDrawer` ✔ |
| Empty state + login prompt | `EmptyState cart` ✔; add "log in to check out faster" (no change, copy only) |
| Delivery note | ours: zone ETA from `/delivery/zones` ✔ (D-048) |
| Recommendations in drawer | **missing data source**: G-16 |
| Item-added popover vs opening the drawer | choose one: G-16 |
