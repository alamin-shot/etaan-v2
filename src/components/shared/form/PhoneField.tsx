import { TextField } from "./TextField";
import type { PhoneFieldProps } from "@/types/components/shared/form";

// Bangladesh mobile number: visible +880 prefix, phone keyboard, autofill of the local number.
export function PhoneField(props: PhoneFieldProps) {
  return (
    <TextField
      {...props}
      type="tel"
      inputMode="tel"
      autoComplete="tel-national"
    />
  );
}
