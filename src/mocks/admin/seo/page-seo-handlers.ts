import { writeAudit } from "@/mocks/admin/audit/store";
import { requireStaffPermission } from "@/mocks/admin/auth/bearer-staff";
import {
  listPageSeo,
  readPageSeo,
  savePageSeo,
} from "@/mocks/admin/seo/page-seo-store";
import { fail, ok } from "@/mocks/helpers/respond";
import { validateInput } from "@/mocks/helpers/validate-input";
import { pageSeoUpdateSchema } from "@/validations/api/admin/page-seo-schemas";
import type { MockContext, MockHandler } from "@/types/mocks/handler";

const notFound = () => fail(404, "NOT_FOUND", "This page does not exist.");

// The page behind /admin/seo/pages/{type}/{id}: "home" only as home/home, the rest as page/{id}.
async function findPage({ store, params }: MockContext) {
  const pages = await listPageSeo(store);
  return pages.find((p) => p.id === params.id && p.type === params.type);
}

// GET /admin/seo/pages (seo.view, L4, D-278).
export const listAdminPageSeo: MockHandler = async (request, { store }) => {
  const auth = await requireStaffPermission(store, request, "seo.view");
  if (!auth.ok) return auth.response;
  return ok({ items: await listPageSeo(store) });
};

// GET /admin/seo/pages/{type}/{id} (seo.view).
export const getAdminPageSeo: MockHandler = async (request, context) => {
  const auth = await requireStaffPermission(context.store, request, "seo.view");
  if (!auth.ok) return auth.response;
  const page = await findPage(context);
  return page ? ok(page) : notFound();
};

// PUT /admin/seo/pages/{type}/{id} (seo.edit): version check, one audit entry.
export const putAdminPageSeo: MockHandler = async (request, context) => {
  const { store, now } = context;
  const auth = await requireStaffPermission(store, request, "seo.edit");
  if (!auth.ok) return auth.response;
  const input = validateInput(pageSeoUpdateSchema, request.body);
  if (!input.ok) return input.response;
  const before = await findPage(context);
  if (!before) return notFound();
  if (before.version !== input.value.version) {
    return fail(
      409,
      "VERSION_CONFLICT",
      "This page was changed by someone else.",
    );
  }
  const { title, description } = input.value;
  const after = {
    ...before,
    title,
    description,
    version: before.version + 1,
    updatedAt: now.toISOString(),
  };
  await savePageSeo(store, after);
  const fields = (["title", "description"] as const).filter(
    (f) => before[f] !== after[f],
  );
  await writeAudit(store, {
    actor: { id: auth.staff.id, name: auth.staff.name, role: auth.staff.role },
    action: "updated",
    entity: { type: "page-seo", id: after.id, label: after.id },
    changes: fields.map((field) => ({
      field,
      before: before[field] || null,
      after: after[field] || null,
    })),
    ip: request.headers?.["x-client-ip"] ?? null,
    userAgent: null,
  });
  return ok(after);
};

// GET /content/page-seo (public): the pages that have their own text.
export const getPublicPageSeo: MockHandler = async (_request, { store }) => {
  const saved = await readPageSeo(store);
  const pages = Object.fromEntries(
    Object.entries(saved)
      .filter(([, page]) => page && (page.title || page.description))
      .map(([id, page]) => [
        id,
        { title: page?.title ?? "", description: page?.description ?? "" },
      ]),
  );
  return ok({ pages });
};
