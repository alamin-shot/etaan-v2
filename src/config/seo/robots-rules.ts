// robots.txt rules (Part 5 §1, D-044, D-142). AI crawlers are allowed on public pages like every
// other crawler. Private areas and filter/sort URLs are blocked for all; `?page=` never is.
export const DISALLOWED_PATHS = [
  "/api/",
  "/*/cart",
  "/*/checkout",
  "/*/account",
  "/*/dev/",
  "/*/demo/",
  "/*?*sort=*",
  "/*?*size=*",
  "/*?*colour=*",
  "/*?*price=*",
  "/*?*inStock=*",
  "/*?*fit=*",
  "/*?*productType=*",
  "/*?*season=*",
  "/*?*view=*",
] as const;
