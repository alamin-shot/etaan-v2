import {
  getMailbox,
  resendVerification,
  verifyEmail,
} from "@/mocks/handlers/auth/email";
import { loginUser } from "@/mocks/handlers/auth/login";
import { sendOtp, verifyOtp } from "@/mocks/handlers/auth/otp";
import { forgotPassword, resetPassword } from "@/mocks/handlers/auth/password";
import { registerUser } from "@/mocks/handlers/auth/register";
import { logoutSession } from "@/mocks/handlers/auth/logout";
import { getMe } from "@/mocks/handlers/auth/me";
import { refreshSession } from "@/mocks/handlers/auth/refresh";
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
  { method: "POST", pattern: "/auth/login", handler: loginUser },
  { method: "POST", pattern: "/auth/refresh", handler: refreshSession },
  { method: "POST", pattern: "/auth/logout", handler: logoutSession },
  { method: "GET", pattern: "/auth/me", handler: getMe },
  { method: "POST", pattern: "/auth/register", handler: registerUser },
  { method: "POST", pattern: "/auth/otp/send", handler: sendOtp },
  { method: "POST", pattern: "/auth/otp/verify", handler: verifyOtp },
  { method: "POST", pattern: "/auth/password/forgot", handler: forgotPassword },
  { method: "POST", pattern: "/auth/password/reset", handler: resetPassword },
  { method: "POST", pattern: "/auth/email/verify", handler: verifyEmail },
  {
    method: "POST",
    pattern: "/auth/email/resend",
    handler: resendVerification,
  },
  { method: "GET", pattern: "/demo/mailbox", handler: getMailbox },
];
