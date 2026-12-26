import { done, ok, page, refuse, save } from "./answer.mjs";

export const settings = {
  store: {
    name: "Etaan",
    phone: "09600000000",
    email: "help@etaan.test",
    address: "Dhaka",
    openingHours: "Every day, 10 am to 8 pm",
    social: { facebook: "", instagram: "", youtube: "", tiktok: "" },
    version: 1,
  },
  delivery: {
    zones: [
      ["inside_dhaka", "Inside Dhaka", 7000, 1, 2],
      ["outside_dhaka", "Outside Dhaka", 13000, 3, 5],
    ].map(([id, name, fee, min, max]) => ({
      id,
      name,
      fee,
      etaDays: { min, max },
    })),
    freeShippingThreshold: 300000,
    codMaxAmount: 1000000,
    version: 1,
  },
  invoice: { bin: "", vatPercent: null, version: 1 },
};
const staff = [
  ["staff-owner", "Test Owner", "owner", "active"],
  ["staff-support", "Test Support", "support", "active"],
].map(([id, name, role, status]) => ({
  id,
  name,
  email: `${role}@staff.test`,
  role,
  status,
  twoStep: true,
  lastSignInAt: "2026-12-23T09:00:00+06:00",
  version: 1,
}));
const find = (id) => staff.find((one) => one.id === id);

// Settings and staff accounts (BACKEND-ADMIN §§3–4).
export const ACCOUNTS = {
  "GET /settings": () => ok(settings),
  "PATCH /settings/store": ({ body }) =>
    save(settings.store, body) ?? ok(settings),
  "PATCH /settings/delivery": ({ body }) =>
    save(settings.delivery, body) ?? ok(settings),
  "GET /staff": () => ok({ items: staff }),
  "POST /staff": ({ body }) => {
    if (staff.some(({ email }) => email === body.email))
      return refuse(409, "EMAIL_TAKEN");
    const id = `staff-${staff.length + 1}`;
    const fresh = { twoStep: false, lastSignInAt: null, version: 1 };
    staff.push({ ...body, ...fresh, id, status: "invited" });
    return ok(find(id));
  },
  "PATCH /staff/:id": ({ params, body: { active, ...body } }) => {
    const one = find(params.id);
    if (one.role === "owner" && !active) return refuse(409, "LAST_OWNER");
    const status = active ? "active" : "inactive";
    return save(one, { ...body, status }) ?? ok(one);
  },
  "DELETE /staff/:id": ({ params }) => {
    const one = find(params.id);
    if (one.status !== "invited") return refuse(409, "ACCOUNT_USED");
    staff.splice(staff.indexOf(one), 1);
    return done;
  },
  "POST /staff/:id/invite": () => done,
  "POST /staff/:id/reset-two-step": ({ params }) => {
    find(params.id).twoStep = false;
    return done;
  },
  "GET /audit": () => ok({ ...page([]), pageSize: 20 }),
};
