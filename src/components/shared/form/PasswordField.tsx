"use client";

import { TextField } from "./TextField";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { usePasswordVisibility } from "@/hooks/form/use-password-visibility";
import type { PasswordFieldProps } from "@/types/components/shared/form";

// Password with a show/hide eye button (D-203). The button names what it will do next.
export function PasswordField({
  showPasswordLabel,
  hidePasswordLabel,
  ...props
}: PasswordFieldProps) {
  const { visible, toggle } = usePasswordVisibility();
  return (
    <TextField
      {...props}
      type={visible ? "text" : "password"}
      suffix={
        <IconButton
          label={visible ? hidePasswordLabel : showPasswordLabel}
          icon={<Icon name={visible ? "eye-off" : "eye"} />}
          variant="ghost"
          size="sm"
          aria-pressed={visible}
          onClick={toggle}
        />
      }
    />
  );
}
