import { describe, expect, it, vi } from "vitest";

import { findRoute } from "@/lib/server-functions/find-route";
import { SHOP_ROUTES } from "@/lib/server-functions/routes/shop-routes";
import { STAFF_ROUTES } from "@/lib/server-functions/routes/staff-routes";

vi.mock("@/config/env", () => ({ env: {} }));
vi.mock("@/config/env-public", () => ({
  publicEnv: { NEXT_PUBLIC_SITE_URL: "http://localhost:3000" },
}));

const shop = (method: string, path: string) =>
  findRoute(SHOP_ROUTES, method, path);
const staff = (method: string, path: string) =>
  findRoute(STAFF_ROUTES, method, path);

describe("Server Function route tables (D-297)", () => {
  it("finds the row and its params; fixed names win over ids", () => {
    expect(shop("PATCH", "/cart/items/l1")?.params).toEqual({ lineId: "l1" });
    expect(staff("GET", "/products/options")?.route.pattern).toBe(
      "/products/options",
    );
    expect(staff("PATCH", "/categories/men/shirts")?.params).toEqual({
      path: "men/shirts",
    });
  });

  it("wrong methods, encoded slashes and bad encoding match nothing", () => {
    expect(shop("DELETE", "/cart")).toBeNull();
    expect(shop("PATCH", "/cart/items/a%2Fb")).toBeNull();
    expect(shop("PATCH", "/cart/items/%zz")).toBeNull();
  });

  it("the shop's table has no staff rows, and no POST beyond the listed ones", () => {
    expect(shop("POST", "/products")).toBeNull();
    expect(shop("POST", "/orders/settle")).toBeNull();
    expect(staff("GET", "/cart")).toBeNull();
  });

  it("starting a checkout is not mistaken for a checkout id", () => {
    expect(shop("POST", "/checkout/sessions")?.params).toEqual({});
    expect(shop("POST", "/checkout/co_1/place-order")?.params).toEqual({
      id: "co_1",
    });
  });
});
