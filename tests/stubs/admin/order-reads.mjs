import { ok, page, refuse } from "./answer.mjs";
import { find, orderRow, orders } from "./orders.mjs";

const inStatus = (status) =>
  orders.filter((one) => one.status.delivery === status).length;
const counts = () => ({
  toConfirm: inStatus("placed"),
  toPack: inStatus("confirmed"),
  toShip: inStatus("packed"),
  onTheWay: inStatus("shipped"),
  failed: inStatus("delivery_failed"),
  toCall: orders.filter(toCall).length,
});
const toCall = ({ status, calls }) =>
  status.delivery === "placed" &&
  ["no_answer", "later"].includes(calls[0]?.result);

export const ORDERS = {
  "GET /orders": ({ query: { q = "", status, payment, source, tag, call } }) =>
    ok({
      ...page(
        orders
          .filter(
            (one) =>
              (!status || one.status.delivery === status) &&
              (!payment || one.status.money === payment) &&
              (!source || one.source === source) &&
              (!tag || one.tags.includes(tag)) &&
              (!call || toCall(one)) &&
              `${one.number} ${one.address.phone}`.includes(q),
          )
          .map(orderRow),
      ),
      counts: counts(),
    }),
  "GET /orders/counts": () => ok(counts()),
  "GET /orders/:id": ({ params }) =>
    find(params.id) ? ok(find(params.id)) : refuse(404, "NOT_FOUND"),
};
