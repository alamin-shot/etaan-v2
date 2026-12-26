import { ADMIN_PAGE_SIZE } from "@/constants/admin/list";
import { requireStaffPermission } from "@/mocks/admin/auth/bearer-staff";
import {
  matchesOrder,
  orderCounts,
  toAdminOrder,
  toOrderRow,
} from "@/mocks/admin/orders/order-rows";
import { listOrders, readOrder } from "@/mocks/handlers/orders/order-store";
import { fail, ok } from "@/mocks/helpers/respond";
import { validateInput } from "@/mocks/helpers/validate-input";
import { adminOrderQuerySchema } from "@/validations/api/admin/order-query-schemas";
import type { MockHandler } from "@/types/mocks/handler";

// GET /admin/orders (plan 22 §4.7): filtered, newest first, 50 per page. orders.view.
export const listAdminOrders: MockHandler = async (request, context) => {
  const { store, now } = context;
  const auth = await requireStaffPermission(store, request, "orders.view");
  if (!auth.ok) return auth.response;
  const input = validateInput(adminOrderQuerySchema, request.query);
  if (!input.ok) return input.response;
  const { page, ...filters } = input.value;
  const all = await listOrders(store, now);
  const found = all.filter((order) => matchesOrder(order, filters));
  const start = (page - 1) * ADMIN_PAGE_SIZE;
  return ok({
    items: found.slice(start, start + ADMIN_PAGE_SIZE).map(toOrderRow),
    page,
    pageSize: ADMIN_PAGE_SIZE,
    total: found.length,
    counts: orderCounts(all),
  });
};

// GET /admin/orders/counts: for the sidebar. orders.view.
export const getOrderCounts: MockHandler = async (request, context) => {
  const { store, now } = context;
  const auth = await requireStaffPermission(store, request, "orders.view");
  if (!auth.ok) return auth.response;
  return ok(orderCounts(await listOrders(store, now)));
};

// GET /admin/orders/{id}: orders.view.
export const getAdminOrder: MockHandler = async (request, context) => {
  const { store, now, params } = context;
  const auth = await requireStaffPermission(store, request, "orders.view");
  if (!auth.ok) return auth.response;
  const order = await readOrder(store, params.id ?? "", now);
  return order
    ? ok(toAdminOrder(order))
    : fail(404, "NOT_FOUND", "This order does not exist.");
};
