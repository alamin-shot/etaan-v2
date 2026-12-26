// What every stub call answers with (BACKEND-ADMIN §2): { data }, { error }, or 204.
export const ok = (data) => ({ status: 200, body: { data } });
export const done = { status: 204 };
export const refuse = (status, code, meta) => ({
  status,
  body: { error: { status, code, message: code, ...(meta && { meta }) } },
});
export const taka = (amount) => ({ amount: amount * 100, currency: "BDT" });
export const page = (items, number = 1) => ({
  items,
  page: Number(number),
  pageSize: 50,
  total: items.length,
});

// Saves a change to a record, unless someone else saved first.
export function save(record, { version, ...changes }) {
  if (version !== record.version) return refuse(409, "VERSION_CONFLICT");
  Object.assign(record, changes, { version: version + 1 });
  return null;
}
