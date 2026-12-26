import { messages } from "./messages.mjs";
import { roles } from "./roles.mjs";
import { tasks } from "./tasks.mjs";
import { guides, pages } from "./content.mjs";
import { codes, sales, statusOf } from "./discounts.mjs";
import { couriers } from "./delivery.mjs";
import { expenses } from "./office.mjs";
import { orders } from "./orders.mjs";
import { PRODUCTS } from "./products.mjs";
import { collections } from "./product-tools.mjs";
import { purchases } from "./purchases.mjs";
import { suppliers } from "./suppliers.mjs";

const place = (kind, id, label) => ({ kind, id, label });
const inUse = (uses) => (uses.length ? { code: "IN_USE", uses } : null);
const DONE = ["delivered", "cancelled", "returned"];
const openWith = (id) =>
  orders.filter(
    ({ status, lines }) =>
      !DONE.includes(status.delivery) &&
      lines.some(({ product }) => product.id === id),
  );

/** kind → its list, what a row is called, and why one can't be deleted. */
export const KINDS = {
  products: {
    list: PRODUCTS,
    refused: ({ id }) => {
      const uses = openWith(id).map((o) => place("orders", o.id, o.number));
      return uses.length ? { code: "OPEN_ORDERS", uses } : null;
    },
  },
  collections: {
    list: collections,
    refused: ({ onHome }) =>
      inUse(onHome ? [place("home", "home", "Home page")] : []),
  },
  discounts: {
    list: codes,
    name: ({ code }) => code,
    rename: (code) => ({ code }),
    fresh: { used: 0 },
    refused: ({ used }) => (used ? { code: "ALREADY_USED", uses: [] } : null),
  },
  "flash-sales": {
    list: sales,
    name: ({ title }) => title,
    refused: (one) =>
      statusOf(one) === "scheduled"
        ? null
        : { code: "ALREADY_STARTED", uses: [] },
  },
  suppliers: {
    list: suppliers,
    refused: ({ id }) =>
      inUse(
        purchases
          .filter(({ supplier }) => supplier.id === id)
          .map((one) => place("purchases", one.id, one.number)),
      ),
  },
  purchases: {
    list: purchases,
    name: ({ number }) => number,
    refused: ({ status }) =>
      status === "draft" ? null : { code: "PURCHASE_CLOSED", uses: [] },
  },
  couriers: {
    list: couriers,
    refused: ({ id }) =>
      inUse(
        orders
          .filter(({ courier }) => courier?.courier === id)
          .map((o) => place("orders", o.id, o.number)),
      ),
  },
  pages: {
    list: pages,
    idOf: ({ slug }) => slug,
    name: ({ title }) => title,
    rename: (_, id) => ({ slug: id, hidden: true }),
    show: (one, active) => Object.assign(one, { hidden: !active }),
    refused: ({ hidden }) =>
      hidden === undefined ? { code: "FIXED", uses: [] } : null,
  },
  "size-guides": {
    list: guides,
    name: ({ title }) => title,
    refused: ({ categoryIds }) =>
      inUse(categoryIds.map((id) => place("categories", id, id))),
  },
  roles: {
    list: roles,
    fresh: { builtIn: false, staff: 0 },
    refused: ({ staff }) => (staff ? { code: "IN_USE", uses: [] } : null),
  },
  messages: { list: messages },
  tasks: { list: tasks, name: ({ text }) => text },
  expenses: { list: expenses, name: ({ note, category }) => note || category },
};
