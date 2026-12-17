"use client";

import { useState } from "react";

import { TextField } from "./TextField";
import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import type { PasswordFieldProps } from "@/types/components/shared/password-field";

// Password field with a show/hide toggle. The toggle is purely visual micro-state (§10.5).
export function PasswordField({
  showText,
  hideText,
  ...props
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  return (
    <TextField
      {...props}
      type={visible ? "text" : "password"}
      suffix={
        <IconButton
          label={visible ? hideText : showText}
          size="sm"
          variant="ghost"
          aria-pressed={visible}
          onClick={() => setVisible((shown) => !shown)}
          icon={<Icon name={visible ? "eye-off" : "eye"} />}
        />
      }
    />
  );
}
