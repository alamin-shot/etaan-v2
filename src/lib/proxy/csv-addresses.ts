import type { ProxyAddress } from "@/types/proxy/address";

// Lists staff download as a CSV file: real addresses, so the browser saves them (plans 17, 24, 25).
export const CSV_ADDRESSES: readonly ProxyAddress[] = [
  // The products list (plan 17).
  {
    pattern: "/admin/products/export",
    answer: async (request) =>
      (
        await import("@/lib/api-handlers/admin/staff-products")
      ).staffProductExport(request),
  },
  // A report (plan 24 I).
  {
    pattern: "/admin/reports/export",
    answer: async (request) =>
      (
        await import("@/lib/api-handlers/admin/staff-report-export")
      ).staffReportExport(request),
  },
  // Orders (plan 25 J).
  {
    pattern: "/admin/orders/export",
    answer: async (request) =>
      (
        await import("@/lib/api-handlers/admin/staff-order-export")
      ).staffOrderExport(request),
  },
  // Payments (plan 25 K).
  {
    pattern: "/admin/billing/payments/export",
    answer: async (request) =>
      (
        await import("@/lib/api-handlers/admin/staff-payment-export")
      ).staffPaymentExport(request),
  },
  // Customers, the owner only (plan 25 N).
  {
    pattern: "/admin/customers/export",
    answer: async (request) =>
      (
        await import("@/lib/api-handlers/admin/staff-customer-export")
      ).staffCustomerExport(request),
  },
  // Any other list with a file (plan 26 A).
  {
    pattern: "/admin/export/:list",
    answer: async (request, { list = "" }) =>
      (
        await import("@/lib/api-handlers/admin/staff-list-export")
      ).staffListExport(request, list),
  },
];
