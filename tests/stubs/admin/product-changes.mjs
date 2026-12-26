import { ok, refuse, taka } from "./answer.mjs";
import { PRODUCTS } from "./products.mjs";

const history = [];
const pricesOf = ({ price, compareAtPrice }) => ({ price, compareAtPrice });
const money = (poisha) => taka(Math.floor(poisha / 100));

/** The new prices, a code when it stays as it is, null when it isn't about prices. */
function next({ price, compareAtPrice: old }, change) {
  if (change.kind === "endSale")
    return old ? { price: old, compareAtPrice: null } : "NO_SALE";
  if (change.kind === "sale") {
    const from = (old ?? price).amount;
    const cut = money((from * (100 - change.percent)) / 100);
    return { price: cut, compareAtPrice: money(from) };
  }
  if (change.kind !== "price") return null;
  const { by, value } = change.step;
  const step = ({ amount }) =>
    money(by === "percent" ? (amount * (100 + value)) / 100 : amount + value);
  if (step(price).amount < 100) return "TOO_LOW";
  return { price: step(price), compareAtPrice: old && step(old) };
}

function plan({ ids, change }) {
  const rows = ids.map((id) => PRODUCTS.find((one) => one.id === id));
  const tried = rows.map((row) => ({ row, now: next(row, change) }));
  const codes = tried.filter(({ now }) => typeof now === "string");
  const fine = tried.filter(({ now }) => typeof now !== "string");
  return {
    check: JSON.stringify(rows.map(({ version }) => version)),
    items: fine.map(({ row, now }) => ({
      ...{ id: row.id, name: row.name },
      ...{ was: now && pricesOf(row), now },
    })),
    skipped: codes.map(({ row: { id, name }, now }) => ({
      ...{ id, name, code: now },
    })),
  };
}

const set = (id, prices) => {
  const row = PRODUCTS.find((one) => one.id === id);
  Object.assign(row, prices, { version: row.version + 1 });
  return { id, slug: row.slug };
};

// Many products at once and quick edits (BACKEND-ADMIN §28).
export const PRODUCT_CHANGES = {
  "POST /products/changes/preview": ({ body }) => ok(plan(body)),
  "POST /products/changes": ({ body, staff }) => {
    const { check, items, skipped } = plan(body);
    if (check !== body.check) return refuse(409, "CHANGED");
    const id = `change-${history.length + 1}`;
    history.unshift({
      ...{ id, items, by: staff.name, at: new Date().toISOString() },
      ...{ reason: body.reason, change: body.change, target: null },
      ...{ products: items.length, canGoBack: true },
    });
    return ok({ id, updated: items.map((o) => set(o.id, o.now)), skipped });
  },
  "GET /products/changes": () => ok({ items: history }),
  "POST /products/changes/:id/back": ({ params }) => {
    const one = history.find(({ id }) => id === params.id);
    if (!one.canGoBack) return refuse(409, "TOO_LATE");
    one.canGoBack = false;
    const updated = one.items.map(({ id, was }) => set(id, was));
    return ok({ id: one.id, updated, skipped: [] });
  },
  "PATCH /products/:id/quick": ({ params, body }) => {
    const row = PRODUCTS.find(({ id }) => id === params.id);
    if (row.version !== body.version) return refuse(409, "VERSION_CONFLICT");
    const old = body.compareAtPrice;
    const prices = {
      price: money(body.price),
      compareAtPrice: old && money(old),
    };
    set(row.id, { ...prices, status: body.status });
    return ok({ id: row.id, slug: row.slug, version: row.version });
  },
};
