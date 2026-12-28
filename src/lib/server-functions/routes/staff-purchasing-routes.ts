import "server-only";

import { moduleWrite } from "@/lib/server-functions/routes/module-write";
import {
  purchaseSchema,
  purchaseStepSchema,
  purchaseUpdateSchema,
  purchaseWriteSchema,
} from "@/validations/api/admin/purchase-schemas";
import {
  productCostSchema,
  stockCountResultSchema,
  stockCountSchema,
} from "@/validations/api/admin/stock-history-schemas";
import {
  supplierSchema,
  supplierUpdateSchema,
  supplierWriteSchema,
} from "@/validations/api/admin/supplier-schemas";
import {
  stockAdjustResultSchema,
  stockAdjustSchema,
} from "@/validations/api/admin/stock-adjust-schemas";
import type { ServerRoute } from "@/types/server-functions/server-call";

const buy = { module: "purchasing", result: purchaseSchema } as const;
const supplier = { module: "purchasing", result: supplierSchema } as const;

const step = (name: "receive" | "cancel") =>
  moduleWrite({
    ...buy,
    method: "POST",
    pattern: `/purchases/:id/${name}`,
    permission: "purchases.edit",
    body: purchaseStepSchema,
    keyed: true,
  });

// Purchases, suppliers, stock counts and costs (BACKEND-ADMIN §16).
export const STAFF_PURCHASING_ROUTES: readonly ServerRoute[] = [
  moduleWrite({
    ...buy,
    method: "POST",
    pattern: "/purchases",
    permission: "purchases.create",
    body: purchaseWriteSchema,
    keyed: true,
  }),
  moduleWrite({
    ...buy,
    method: "PATCH",
    pattern: "/purchases/:id",
    permission: "purchases.edit",
    body: purchaseUpdateSchema,
  }),
  step("receive"),
  step("cancel"),
  moduleWrite({
    ...supplier,
    method: "POST",
    pattern: "/suppliers",
    permission: "purchases.create",
    body: supplierWriteSchema,
    keyed: true,
  }),
  moduleWrite({
    ...supplier,
    method: "PATCH",
    pattern: "/suppliers/:id",
    permission: "purchases.edit",
    body: supplierUpdateSchema,
  }),
  moduleWrite({
    module: "purchasing",
    method: "POST",
    pattern: "/stock/count",
    permission: "inventory.edit",
    body: stockCountSchema,
    result: stockCountResultSchema,
    keyed: true,
  }),
  moduleWrite({
    module: "stockTools",
    method: "POST",
    pattern: "/stock/adjust",
    permission: "inventory.edit",
    body: stockAdjustSchema,
    result: stockAdjustResultSchema,
    keyed: true,
  }),
  moduleWrite({
    module: "purchasing",
    method: "PUT",
    pattern: "/products/:id/cost",
    permission: "products.cost",
    body: productCostSchema,
    result: productCostSchema,
  }),
];
