const NESTED = {
  given: "givenAway",
  last: "lastPurchaseAt",
  starts: "startsAt",
};
const valueOf = (row, id) => {
  const value = row[NESTED[id] ?? id] ?? row[`${id}At`] ?? "";
  return typeof value === "object" ? value.amount : value;
};

/** `sort` and `pageSize` of any list (BACKEND-ADMIN §22), after its own filters. */
export function withView(answer, { sort, pageSize }) {
  const data = answer.body?.data;
  if (!Array.isArray(data?.items) || !data.page) return answer;
  const id = sort?.replace("-", "");
  const way = sort?.startsWith("-") ? -1 : 1;
  const items = [...data.items];
  if (id)
    items.sort((a, b) => {
      const [x, y] = [valueOf(a, id), valueOf(b, id)];
      return (typeof x === "number" ? x - y : String(x).localeCompare(y)) * way;
    });
  const size = Number(pageSize ?? data.pageSize);
  return {
    ...answer,
    body: { data: { ...data, items: items.slice(0, size), pageSize: size } },
  };
}
