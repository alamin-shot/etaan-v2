import { getAvailability } from "@/mocks/handlers/catalog/get-availability";
import { getCategory } from "@/mocks/handlers/catalog/get-category";
import { getCategoryTree } from "@/mocks/handlers/catalog/get-category-tree";
import { getProduct } from "@/mocks/handlers/catalog/get-product";
import { getProductIndex } from "@/mocks/handlers/catalog/get-product-index";
import { getRelated } from "@/mocks/handlers/catalog/get-related";
import { listProducts } from "@/mocks/handlers/catalog/list-products";
import {
  getSizeGuide,
  listSizeGuides,
} from "@/mocks/handlers/catalog/size-guides";
import {
  getContentPage,
  getHome,
} from "@/mocks/handlers/content/content-reads";
import { getNavigation } from "@/mocks/handlers/content/get-navigation";
import { subscribeNewsletter } from "@/mocks/handlers/newsletter/subscribe";
import {
  getActiveFlashSales,
  getDeliveryZones,
  getTime,
} from "@/mocks/handlers/promotions/promotion-reads";
import { search } from "@/mocks/handlers/search/search";
import { suggest } from "@/mocks/handlers/search/suggest";
import { ADMIN_ROUTES } from "@/mocks/routes-admin";
import { AUTH_ROUTES } from "@/mocks/routes-auth";
import { CART_ROUTES } from "@/mocks/routes-cart";
import { CHECKOUT_ROUTES } from "@/mocks/routes-checkout";
import { MEDIA_ROUTES } from "@/mocks/routes-media";
import { ORDER_ROUTES } from "@/mocks/routes-orders";
import { SEO_ROUTES } from "@/mocks/routes-seo";
import type { MockRoute } from "@/types/mocks/handler";

// Route table, first match wins: fixed paths before patterns with params.
export const MOCK_ROUTES: MockRoute[] = [
  { method: "GET", pattern: "/content/navigation", handler: getNavigation },
  { method: "GET", pattern: "/content/home", handler: getHome },
  { method: "GET", pattern: "/content/pages/:slug", handler: getContentPage },
  {
    method: "GET",
    pattern: "/promotions/flash-sales/active",
    handler: getActiveFlashSales,
  },
  { method: "GET", pattern: "/time", handler: getTime },
  { method: "GET", pattern: "/delivery/zones", handler: getDeliveryZones },
  { method: "GET", pattern: "/catalog/categories", handler: getCategoryTree },
  { method: "GET", pattern: "/catalog/categories/*path", handler: getCategory },
  {
    method: "GET",
    pattern: "/catalog/product-index",
    handler: getProductIndex,
  },
  { method: "GET", pattern: "/catalog/products", handler: listProducts },
  {
    method: "GET",
    pattern: "/catalog/products/:slug/availability",
    handler: getAvailability,
  },
  {
    method: "GET",
    pattern: "/catalog/products/:slug/related",
    handler: getRelated,
  },
  { method: "GET", pattern: "/catalog/products/:slug", handler: getProduct },
  { method: "GET", pattern: "/catalog/size-guides", handler: listSizeGuides },
  { method: "GET", pattern: "/catalog/size-guides/:id", handler: getSizeGuide },
  { method: "GET", pattern: "/search/suggest", handler: suggest },
  { method: "GET", pattern: "/search", handler: search },
  {
    method: "POST",
    pattern: "/newsletter/subscribe",
    handler: subscribeNewsletter,
  },
  ...AUTH_ROUTES,
  ...ADMIN_ROUTES,
  ...MEDIA_ROUTES,
  ...SEO_ROUTES,
  ...CART_ROUTES,
  ...CHECKOUT_ROUTES,
  ...ORDER_ROUTES,
];
