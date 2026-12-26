import { done, ok, refuse } from "./answer.mjs";
import { customers } from "./customers.mjs";

const find = (id) => customers.find((one) => one.id === id);
const remove = (one) => customers.splice(customers.indexOf(one), 1);

// Personal data (BACKEND-ADMIN §33).
export const PRIVACY = {
  "POST /customers/:id/erase": ({ params, body }) => {
    const one = find(params.id);
    if (one.version !== body.version) return refuse(409, "VERSION_CONFLICT");
    if (one.recentOrders.length) return refuse(409, "OPEN_ORDERS");
    remove(one);
    return done;
  },
  "POST /customers/:id/join/preview": ({ params, body }) => {
    const other = customers.find(({ phone }) => phone === body.phone);
    if (!other) return refuse(404, "NOT_FOUND");
    if (other.id === params.id) return refuse(409, "SAME");
    const { id, name, phone, orders, version } = other;
    return ok({ id, name, phone, orders, version });
  },
  "POST /customers/:id/join": ({ params, body }) => {
    const [one, other] = [find(params.id), find(body.otherId)];
    if (one.version !== body.version) return refuse(409, "VERSION_CONFLICT");
    one.orders += other.orders;
    one.version += 1;
    remove(other);
    return ok(one);
  },
};
