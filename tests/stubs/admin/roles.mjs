import { ok, refuse, save } from "./answer.mjs";
import { STAFF } from "./auth.mjs";

const builtIn = (id, name, permissions, staff = 0) => ({
  ...{ id, name, permissions, staff },
  ...{ builtIn: true, version: 1 },
});
const view = (areas) => areas.split(" ").map((area) => `${area}.view`);
export const roles = [
  builtIn("owner", "Owner", STAFF.owner.permissions, 1),
  builtIn("admin", "Admin", view("overview products orders returns")),
  builtIn("catalogManager", "Catalog manager", view("overview products")),
  builtIn("orderManager", "Order manager", view("overview orders returns")),
  builtIn("contentEditor", "Content editor", view("overview content")),
  builtIn("support", "Support", STAFF.support.permissions, 1),
  builtIn("viewer", "Viewer", view("overview products orders")),
  {
    ...builtIn("role-packing", "Packing team", view("overview orders"), 2),
    builtIn: false,
  },
];
const find = (id) => roles.find((one) => one.id === id);
const taken = (name, id) =>
  roles.some((one) => one.name === name && one.id !== id);

// Own roles (BACKEND-ADMIN §30).
export const ROLES = {
  "GET /roles": () => ok({ items: roles }),
  "GET /roles/:id": ({ params }) =>
    find(params.id) ? ok(find(params.id)) : refuse(404, "NOT_FOUND"),
  "POST /roles": ({ body }) => {
    if (taken(body.name)) return refuse(409, "NAME_TAKEN");
    const { permissions } = find(body.from);
    const id = `role-${roles.length + 1}`;
    roles.push({ ...builtIn(id, body.name, permissions), builtIn: false });
    return ok(find(id));
  },
  "PATCH /roles/:id": ({ params, body }) => {
    const one = find(params.id);
    if (one.builtIn) return refuse(409, "BUILT_IN");
    if (taken(body.name, params.id)) return refuse(409, "NAME_TAKEN");
    return save(one, body) ?? ok(one);
  },
};
