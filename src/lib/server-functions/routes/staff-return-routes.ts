import "server-only";

import { stockTags } from "@/lib/cache/catalog-tags";
import { moduleWrite } from "@/lib/server-functions/routes/module-write";
import { returnSchema } from "@/validations/api/admin/return-schemas";
import {
  refundAskSchema,
  refundDecisionSchema,
  refundPaidSchema,
  returnCancelSchema,
  returnCreateSchema,
  returnExchangeSchema,
  returnReceiveSchema,
} from "@/validations/api/admin/return-write-schemas";
import type { AdminReturn } from "@/types/api/admin/returns";
import type { ServerRoute } from "@/types/server-functions/server-call";

const common = {
  module: "returns",
  method: "POST",
  permission: "returns.edit",
  result: returnSchema,
} as const;

// Pieces that came back or went out: the shop's stock is old now.
const tags = ({ lines }: AdminReturn) =>
  lines.flatMap((line) => stockTags(line.product.id));

// Returns, exchanges and refunds (BACKEND-ADMIN §6). A refund needs Owner or Admin.
export const STAFF_RETURN_ROUTES: readonly ServerRoute[] = [
  moduleWrite({
    ...common,
    pattern: "/returns",
    body: returnCreateSchema,
    keyed: true,
  }),
  moduleWrite({
    ...common,
    pattern: "/returns/:id/receive",
    body: returnReceiveSchema,
    tags,
  }),
  moduleWrite({
    ...common,
    pattern: "/returns/:id/cancel",
    body: returnCancelSchema,
  }),
  moduleWrite({
    ...common,
    pattern: "/returns/:id/refund",
    body: refundAskSchema,
    keyed: true,
  }),
  moduleWrite({
    ...common,
    pattern: "/returns/:id/refund/decision",
    permission: "returns.approve",
    body: refundDecisionSchema,
  }),
  moduleWrite({
    ...common,
    pattern: "/returns/:id/refund/paid",
    body: refundPaidSchema,
    keyed: true,
  }),
  moduleWrite({
    ...common,
    pattern: "/returns/:id/exchange",
    body: returnExchangeSchema,
    keyed: true,
    tags,
  }),
];
