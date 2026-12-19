import {
  bearerStaff,
  requireStaffPermission,
} from "@/mocks/admin/auth/bearer-staff";
import { readAudit } from "@/mocks/admin/audit/store";
import {
  DEFAULT_MOCK_TOTP,
  DEMO_STAFF_PASSWORD,
  MOCK_STAFF,
} from "@/mocks/admin/staff/data";
import { saveTheme } from "@/mocks/admin/staff/helpers";
import { ok } from "@/mocks/helpers/respond";
import { validateInput } from "@/mocks/helpers/validate-input";
import { auditQuerySchema } from "@/validations/api/admin/audit-schemas";
import { staffPreferencesRequestSchema } from "@/validations/api/admin/staff-schemas";
import type { MockHandler } from "@/types/mocks/handler";

// PATCH /admin/me/preferences { theme } → { staff } (D-156). Any signed-in staff member.
export const updateStaffPreferences: MockHandler = async (
  request,
  { store },
) => {
  const auth = await bearerStaff(store, request);
  if (!auth.ok) return auth.response;
  const input = validateInput(staffPreferencesRequestSchema, request.body);
  if (!input.ok) return input.response;
  await saveTheme(store, auth.staff.id, input.value.theme);
  return ok({ staff: { ...auth.staff, theme: input.value.theme } });
};

// GET /admin/audit?page&pageSize&entity&entityId&actor (D-150): needs audit.view.
export const listAudit: MockHandler = async (request, { store, now }) => {
  const auth = await requireStaffPermission(store, request, "audit.view");
  if (!auth.ok) return auth.response;
  const input = validateInput(auditQuerySchema, request.query);
  if (!input.ok) return input.response;
  const { page, pageSize, entity, entityId, actor } = input.value;
  const all = (await readAudit(store, now)).filter(
    (item) =>
      (!entity || item.entity.type === entity) &&
      (!entityId || item.entity.id === entityId) &&
      (!actor || item.actor.id === actor),
  );
  const items = all.slice((page - 1) * pageSize, page * pageSize);
  return ok({ items, page, pageSize, total: all.length });
};

// GET /demo/admin-accounts (mocks only, D-250): the demo panel on the staff sign-in page.
export const getDemoStaffAccounts: MockHandler = (_request, { settings }) =>
  ok({
    password: DEMO_STAFF_PASSWORD,
    code: settings.totpCode ?? DEFAULT_MOCK_TOTP,
    accounts: MOCK_STAFF.map(({ email, role }) => ({ email, role })),
  });
