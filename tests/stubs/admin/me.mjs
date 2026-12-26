import { done, ok, refuse } from "./answer.mjs";
import { PASSWORD, STAFF, staffOf } from "./auth.mjs";

const HOUR = 3_600_000;
const ago = (hours) => new Date(Date.now() - hours * HOUR).toISOString();

const session = (id, device, hours, current) => ({
  id,
  device,
  current,
  lastSeenAt: ago(hours),
});
let others = [session("ses-2", "Safari on iPhone", 26, false)];

const notice = (id, kind, targetId, label, hours) => ({
  id,
  kind,
  targetId,
  label,
  at: ago(hours),
});
const notices = [
  notice("not-1", "order", "ord_1", "ET-10000001", 1),
  notice("not-2", "lowStock", "linen-shirt", "Linen shirt, White · M", 5),
  notice("not-4", "task", "task-1", "Order more boxes", 6),
  notice("not-3", "unfinished", "chk-1", "Nadia Rahman", 30),
];
let readUpTo = ago(20);
const bell = () => {
  const items = notices.map((one) => ({ ...one, unread: one.at > readUpTo }));
  return ok({ items, unread: items.filter(({ unread }) => unread).length });
};

// My account and notifications (BACKEND-ADMIN §18).
export const ME = {
  "PATCH /me": ({ body, staff }) => {
    STAFF[staff.role].name = body.name;
    return ok({ staff: staffOf(staff.role) });
  },
  "POST /me/password": ({ body }) =>
    body.current === PASSWORD ? done : refuse(422, "PASSWORD_WRONG"),
  "GET /me/sessions": () =>
    ok({ items: [session("ses-1", "Chrome on Windows", 0, true), ...others] }),
  "POST /me/sessions/sign-out-others": () => {
    others = [];
    return done;
  },
  "GET /notifications": bell,
  "POST /notifications/read": ({ body }) => {
    readUpTo = body.upTo;
    return bell();
  },
};
