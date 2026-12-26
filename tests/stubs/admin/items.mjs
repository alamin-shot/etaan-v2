import { ok, page } from "./answer.mjs";
import { KINDS } from "./item-kinds.mjs";

const DAY = 86_400_000;
const bin = [];
const nameOf = (kind, one) => (KINDS[kind].name ?? ((o) => o.name))(one);
const byId = ({ id }) => id;
let copies = 0;

const active = (one, on) => Object.assign(one, { active: on });
const ACTIONS = {
  on: ({ show = active }, one) => void show(one, true),
  off: ({ show = active }, one) => void show(one, false),
  copy: ({ list, rename }, one) => {
    const id = `copy-${(copies += 1)}`;
    const name = `${one.code ?? one.name ?? ""}-COPY`;
    const { fresh, ...rest } = { ...structuredClone(one), id, version: 1 };
    list.push({ ...rest, ...(rename?.(name, id) ?? { name }), ...fresh });
    return id;
  },
  delete: ({ list }, one, { kind, staff }) => {
    const [gone] = list.splice(list.indexOf(one), 1);
    const at = Date.now();
    bin.unshift({
      kind,
      one: gone,
      deletedAt: new Date(at).toISOString(),
      deletedBy: staff.name,
      goesAt: new Date(at + 30 * DAY).toISOString(),
    });
  },
  restore: ({ list }, one, { kind }) => {
    list.push(one);
    bin.splice(
      bin.findIndex((b) => b.kind === kind && b.one === one),
      1,
    );
  },
};

// One action for many things of a kind, and the bin (BACKEND-ADMIN §22).
export const ITEMS = {
  "POST /items/:kind/:action": ({ params, body, staff }) => {
    const { kind, action } = params;
    const here = KINDS[kind];
    const binned = () => bin.filter((b) => b.kind === kind).map((b) => b.one);
    const done = [];
    const failed = [];
    for (const id of body.ids) {
      const from = action === "restore" ? binned() : here.list;
      const one = from.find((o) => (here.idOf ?? byId)(o) === id);
      const no = one
        ? action === "delete" && here.refused?.(one)
        : { code: "NOT_FOUND", uses: [] };
      const name = one ? nameOf(kind, one) : id;
      if (no) failed.push({ id, name, ...no });
      else {
        const newId = ACTIONS[action](here, one, { kind, staff }) ?? null;
        done.push({ id, name, newId });
      }
    }
    return ok({ done, failed });
  },
  "GET /bin": ({ query: { q = "", kind, page: number } }) =>
    ok(
      page(
        bin
          .map(({ one, ...rest }) => ({
            ...rest,
            id: (KINDS[rest.kind].idOf ?? byId)(one),
            name: nameOf(rest.kind, one),
          }))
          .filter((b) => b.name.toLowerCase().includes(q.toLowerCase()))
          .filter((b) => !kind || b.kind === kind),
        number,
      ),
    ),
};
