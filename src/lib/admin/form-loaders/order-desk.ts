import type {
  OrderDeskErrors,
  OrderNewRules,
} from "@/types/forms/admin-order-desk";

const forms = () => import("@/validations/admin/order-desk-form-schemas");

export const loadOrderNewSchema = async (rules: OrderNewRules) =>
  (await forms()).createOrderNewSchema(rules);

export const loadOrderItemsSchema = async (t: OrderDeskErrors) =>
  (
    await import("@/validations/admin/order-items-form-schema")
  ).createOrderItemsSchema(t);

export const loadOrderCallSchema = async (t: OrderDeskErrors) =>
  (await forms()).createOrderCallSchema(t);

export const loadOrderLabelsSchema = async () =>
  (await forms()).createOrderLabelsSchema();

export const loadBulkShipSchema = async (t: OrderDeskErrors) =>
  (await forms()).createBulkShipSchema(t);
