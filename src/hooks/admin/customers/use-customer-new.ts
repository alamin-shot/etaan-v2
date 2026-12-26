"use client";

import { useRouter } from "next/navigation";

import { useAdminEditor } from "@/hooks/admin/common/use-admin-editor";
import { customerHref } from "@/lib/admin/customers/customers-href";
import { tagsText, toTags } from "@/lib/admin/customers/tags";
import { loadCustomerNewSchema } from "@/lib/admin/form-loaders/customers";
import { toBdPhone, toLocalPhone } from "@/lib/auth/to-bd-phone";
import type { Customer } from "@/types/api/admin/customers";
import type { CustomerNewFormProps } from "@/types/components/pages/admin-customer";
import type { CustomerNewValues } from "@/types/forms/admin-customer";

const service = () => import("@/services/admin/customers");
const EMPTY: CustomerNewValues = { name: "", phone: "", email: "", tags: "" };

const toForm = ({ name, phone, email, tags }: Customer): CustomerNewValues => ({
  name,
  phone: toLocalPhone(phone),
  email: email ?? "",
  tags: tagsText(tags),
});

// Adds a customer (Idempotency-Key), then opens their page.
export function useCustomerNew({ t, ui }: CustomerNewFormProps) {
  const router = useRouter();
  return useAdminEditor({
    initial: EMPTY,
    version: 1,
    loadSchema: loadCustomerNewSchema,
    messages: t.errors,
    save: async ({ name, phone, email, tags }, { key }) =>
      (await service()).createCustomer(
        {
          name,
          phone: toBdPhone(phone) ?? phone,
          email: email || null,
          tags: toTags(tags),
        },
        key,
      ),
    toForm,
    problems: t.problems,
    fields: { PHONE_TAKEN: "phone" },
    onSaved: ({ id }) => router.replace(customerHref(id)),
    ui,
  });
}
