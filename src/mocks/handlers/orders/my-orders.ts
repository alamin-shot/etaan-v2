import { bearerUser } from "@/mocks/helpers/bearer-user";
import { paginate } from "@/mocks/helpers/paginate";
import { ok } from "@/mocks/helpers/respond";
import { validateInput } from "@/mocks/helpers/validate-input";
import {
  listOrders,
  orderInTurn,
  putOrder,
  readOrder,
} from "@/mocks/handlers/orders/order-store";
import { pageQuerySchema } from "@/validations/api/orders/page-query-schema";
import { orderClaimRequestSchema } from "@/validations/api/orders/tracking-schemas";
import { CART_SESSION_HEADER } from "@/constants/cart/cart";
import type { MockOrder } from "@/types/mocks/checkout";
import type { MockHandler } from "@/types/mocks/handler";

const PAGE_SIZE = 10;

const summaryOf = (order: MockOrder) => ({
  id: order.id,
  number: order.number,
  placedAt: order.placedAt,
  status: order.status,
  itemCount: order.lines.reduce((sum, line) => sum + line.qty, 0),
  image: order.lines[0]?.product.image,
  total: order.pricing.total,
});

// GET /orders?page: the signed-in customer's orders, newest first.
export const getMyOrders: MockHandler = async (request, { store, now }) => {
  const auth = await bearerUser(store, request);
  if (!auth.ok) return auth.response;
  const { page } = pageQuerySchema.parse(request.query ?? {});
  const all = await listOrders(store, now);
  const mine = all.filter((order) => order.userId === auth.user.id);
  const { items, pagination } = paginate(mine, page, PAGE_SIZE);
  return ok(items.map(summaryOf), { pagination });
};

// POST /orders/claim { orderId? } (D-230, D-232): guest orders become the customer's: the one just
// placed on this device (proved by the bag id), and every one with their own verified phone.
export const claimOrders: MockHandler = async (request, { store, now }) => {
  const auth = await bearerUser(store, request);
  if (!auth.ok) return auth.response;
  const input = validateInput(orderClaimRequestSchema, request.body);
  if (!input.ok) return input.response;
  const { user } = auth;
  const session = request.headers?.[CART_SESSION_HEADER] ?? "";
  const phone = user.phoneVerified ? user.phone : null;
  const linked: string[] = [];
  for (const order of await listOrders(store, now)) {
    const justPlaced =
      order.id === input.value.orderId &&
      session !== "" &&
      order.session === session;
    const samePhone = phone !== null && order.address.phone === phone;
    if (order.userId !== null || !(justPlaced || samePhone)) continue;
    await orderInTurn(async () => {
      const latest = await readOrder(store, order.id, now);
      if (latest) await putOrder(store, { ...latest, userId: user.id });
    });
    linked.push(order.id);
  }
  return ok({ linked });
};
