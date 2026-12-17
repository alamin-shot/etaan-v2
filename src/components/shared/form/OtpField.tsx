import { TextField } from "./TextField";
import type { OtpFieldProps } from "@/types/components/shared/form";

// The 6-digit SMS code: number keyboard and the phone's "code from Messages" autofill (D-230).
export function OtpField(props: OtpFieldProps) {
  return (
    <TextField
      {...props}
      type="text"
      inputMode="numeric"
      autoComplete="one-time-code"
      maxLength={6}
    />
  );
}
