import { PhoneField, TextField } from "@/components/shared/form";
import type { AddressTextProps } from "@/types/components/features/address";

// Who receives the parcel; the phone is what the courier calls. Two columns only where the form
// itself is wide enough (it also sits in a narrow admin column).
export function ContactFields({ t }: AddressTextProps) {
  return (
    <>
      <TextField
        name="name"
        label={t.name}
        autoComplete="name"
        maxLength={50}
      />
      <div className="@container">
        <div className="grid grid-cols-1 gap-4 @md:grid-cols-2">
          <PhoneField name="phone" label={t.phone} prefix="+880" />
          <TextField
            name="email"
            type="email"
            label={t.email}
            autoComplete="email"
          />
        </div>
      </div>
    </>
  );
}
