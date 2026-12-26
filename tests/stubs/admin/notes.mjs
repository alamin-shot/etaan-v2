import { done } from "./answer.mjs";
import { customers } from "./customers.mjs";
import { orders } from "./orders.mjs";

const calls = (kind, list) => ({
  [`PATCH /${kind}/:id/notes/:note`]: ({ params, body }) => {
    const { notes } = list.find(({ id }) => id === params.id);
    notes.find(({ id }) => id === params.note).text = body.text;
    return done;
  },
  [`DELETE /${kind}/:id/notes/:note`]: ({ params }) => {
    const one = list.find(({ id }) => id === params.id);
    one.notes = one.notes.filter(({ id }) => id !== params.note);
    return done;
  },
});

// One's own notes (BACKEND-ADMIN §22).
export const NOTES = {
  ...calls("orders", orders),
  ...calls("customers", customers),
};
