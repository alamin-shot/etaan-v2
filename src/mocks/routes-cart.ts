import {
  getCart,
  getCartCount,
  mergeCart,
} from "@/mocks/handlers/cart/cart-handlers";
import {
  addCartItem,
  removeCartItem,
  updateCartItem,
} from "@/mocks/handlers/cart/cart-items";
import type { MockRoute } from "@/types/mocks/handler";

// Cart (L5, D-280): the signed-in customer's bag, else the one of the x-cart-session header.
export const CART_ROUTES: MockRoute[] = [
  { method: "GET", pattern: "/cart", handler: getCart },
  { method: "GET", pattern: "/cart/count", handler: getCartCount },
  { method: "POST", pattern: "/cart/merge", handler: mergeCart },
  { method: "POST", pattern: "/cart/items", handler: addCartItem },
  { method: "PATCH", pattern: "/cart/items/:lineId", handler: updateCartItem },
  { method: "DELETE", pattern: "/cart/items/:lineId", handler: removeCartItem },
];
