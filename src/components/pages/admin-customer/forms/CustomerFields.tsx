import { TextField } from "@/components/shared/form";
import { CUSTOMER_LIMITS as MAX } from "@/constants/admin/customers";
import type { CustomerFieldsProps } from "@/types/components/pages/admin-customer";

// Name, number (only when adding), email and tags.
export function CustomerFields({ withPhone, t }: CustomerFieldsProps) {
  const f = t.form;
  return (
    <>
      <TextField
        name="name"
        label={f.name}
        autoComplete="off"
        maxLength={MAX.name}
        required
      />
      {withPhone ? (
        <TextField
          name="phone"
          label={f.phone}
          hint={f.phoneHint}
          type="tel"
          inputMode="tel"
          autoComplete="off"
          required
        />
      ) : null}
      <TextField
        name="email"
        label={f.email}
        inputMode="email"
        autoComplete="off"
      />
      <TextField
        name="tags"
        label={f.tags}
        hint={f.tagsHint}
        autoComplete="off"
      />
    </>
  );
}
