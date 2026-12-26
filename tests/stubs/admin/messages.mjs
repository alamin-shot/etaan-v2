import { ok, refuse, save } from "./answer.mjs";

const message = (id, name, text) => ({ id, name, text, version: 1 });
export const messages = [
  message(
    "msg-1",
    "Order received",
    "Hello {name}, we have your order {number} for {total}.",
  ),
  message("msg-2", "On the way", "{name}, {courier} brings it: {tracking}"),
];
const taken = (name, id) =>
  messages.some((one) => one.name === name && one.id !== id);

// Message templates (BACKEND-ADMIN §32).
export const MESSAGES = {
  "GET /messages": () =>
    ok({ items: messages.toSorted((a, b) => a.name.localeCompare(b.name)) }),
  "POST /messages": ({ body }) => {
    if (taken(body.name)) return refuse(409, "NAME_TAKEN");
    messages.push(message(`msg-${Date.now()}`, body.name, body.text));
    return ok(messages.at(-1));
  },
  "PATCH /messages/:id": ({ params, body }) => {
    if (taken(body.name, params.id)) return refuse(409, "NAME_TAKEN");
    const one = messages.find(({ id }) => id === params.id);
    return save(one, body) ?? ok(one);
  },
};
