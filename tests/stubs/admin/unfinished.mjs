import { ok, page, refuse, save } from "./answer.mjs";
import { orders } from "./orders.mjs";

const HOUR = 3_600_000;
const PEOPLE = [
  ["Mitu Das", "+8801711000021"],
  ["Hasan Ali", "+8801711000022"],
];
const checkouts = PEOPLE.map(([name, phone], index) => ({
  id: `checkout-${index + 1}`,
  at: new Date(Date.now() - (index + 2) * HOUR).toISOString(),
  address: { ...orders[0].address, name, phone },
  lines: orders[0].lines.slice(0, index + 1),
  total: orders[0].lines[0].unitPrice,
  result: "open",
  by: null,
  version: 1,
}));
const find = (id) => checkouts.find((one) => one.id === id);

/** An order was made from it. */
export const endCheckout = (id, by) =>
  Object.assign(find(id) ?? {}, { result: "ordered", by });

// Checkouts nobody finished (BACKEND-ADMIN §15).
export const UNFINISHED = {
  "GET /unfinished-checkouts": ({ query: { q = "", result, page: number } }) =>
    ok(
      page(
        checkouts
          .filter((one) => !result || one.result === result)
          .filter(({ address }) =>
            `${address.name} ${address.phone}`.includes(q),
          ),
        number,
      ),
    ),
  "GET /unfinished-checkouts/:id": ({ params }) =>
    find(params.id) ? ok(find(params.id)) : refuse(404, "NOT_FOUND"),
  "POST /unfinished-checkouts/:id/result": ({ params, body, staff }) => {
    const one = find(params.id);
    return save(one, { ...body, by: staff.name }) ?? ok(one);
  },
};
