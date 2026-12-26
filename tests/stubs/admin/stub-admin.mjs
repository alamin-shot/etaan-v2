import { refuse } from "./answer.mjs";
import { staffOfRequest } from "./auth.mjs";
import { CALLS } from "./calls.mjs";
import { withView } from "./list-view.mjs";
import { withBilling } from "./order-billing.mjs";

const PUBLIC = /^\/admin\/auth\/(login|verify-2fa|refresh|accept-invite)$/;

async function bodyOf(req) {
  let text = "";
  for await (const part of req) text += part;
  return text ? JSON.parse(text) : {};
}

// The admin calls of BACKEND-ADMIN.md, kept in memory, for the e2e tests only (plan 24 Q2).
export async function stubAdmin(req, { pathname, searchParams }) {
  const found = CALLS.find(
    ({ method, path }) => method === req.method && path.test(pathname),
  );
  if (!found) return refuse(404, "NOT_FOUND");
  const staff = staffOfRequest(req);
  if (!staff && !PUBLIC.test(pathname)) return refuse(401, "UNAUTHENTICATED");
  const query = Object.fromEntries(searchParams);
  const answer = await found.answer({
    params: found.path.exec(pathname).groups ?? {},
    query,
    body: await bodyOf(req),
    staff,
  });
  return withBilling(withView(answer, query));
}
