import type { AdminNavId, AdminTitleKey } from "@/types/admin/nav";

// The name of a section's sub-page: the first rule whose path part fits.
export const SUB_PAGES: Partial<
  Record<AdminNavId, readonly (readonly [RegExp, AdminTitleKey])[]>
> = {
  orders: [
    [/^\/new$/, "orderNewTitle"],
    [/^\/unfinished$/, "unfinishedTitle"],
    [/./, "orderTitle"],
  ],
  billing: [
    [/^\/payments$/, "paymentsTitle"],
    [/^\/payouts$/, "payoutsTitle"],
    [/^\/payouts\/new$/, "payoutNewTitle"],
    [/^\/payouts\//, "payoutTitle"],
    [/./, "invoiceListTitle"],
  ],
  delivery: [[/./, "parcelsTitle"]],
  returns: [[/./, "returnTitle"]],
  customers: [
    [/^\/new$/, "customerNewTitle"],
    [/./, "customerTitle"],
  ],
  promotions: [
    [/^\/flash-sales$/, "flashSalesTitle"],
    [/^\/flash-sales\/new$/, "flashSaleNewTitle"],
    [/^\/flash-sales\//, "flashSaleTitle"],
    [/^\/new$/, "discountNewTitle"],
    [/./, "discountTitle"],
  ],
  products: [
    [/^\/new$/, "productNewTitle"],
    [/^\/import$/, "productImportTitle"],
    [/^\/arrange$/, "arrangeTitle"],
    [/^\/changes$/, "productChangesTitle"],
    [/./, "productEditTitle"],
  ],
  categories: [
    [/^\/new$/, "categoryNewTitle"],
    [/./, "categoryEditTitle"],
  ],
  collections: [
    [/^\/new$/, "collectionNewTitle"],
    [/./, "collectionTitle"],
  ],
  content: [
    [/^\/home$/, "homePageTitle"],
    [/^\/announcement$/, "announcementTitle"],
    [/^\/menu$/, "menuTitle"],
    [/^\/size-guides\//, "sizeGuideTitle"],
    [/./, "contentPageTitle"],
  ],
  inventory: [
    [/^\/history$/, "stockHistoryTitle"],
    [/./, "stockCountTitle"],
  ],
  purchases: [
    [/^\/new$/, "purchaseNewTitle"],
    [/./, "purchaseTitle"],
  ],
  suppliers: [
    [/^\/new$/, "supplierNewTitle"],
    [/./, "supplierTitle"],
  ],
  seo: [[/./, "seoPageTitle"]],
  roles: [[/./, "roleTitle"]],
  expenses: [[/./, "repeatingTitle"]],
  settings: [
    [/^\/invoice$/, "invoiceListTitle"],
    [/^\/lists$/, "listsTitle"],
    [/^\/messages$/, "messagesTitle"],
    [/./, "deliveryTitle"],
  ],
};
