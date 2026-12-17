"use client";

import { PhoneField, TextField } from "@/components/shared/form";
import { Tabs } from "@/components/ui/tabs";
import type { ContactTabsProps } from "@/types/components/pages/register";

// Email or mobile number (D-237): two tabs, each with its own field.
export function ContactTabs({ t, value, onChange }: ContactTabsProps) {
  return (
    <Tabs
      label={t.contactLabel}
      value={value}
      onChange={(id) => onChange(id === "phone" ? "phone" : "email")}
      items={[
        {
          id: "email",
          label: t.contactEmail,
          content: (
            <TextField
              name="email"
              type="email"
              autoComplete="email"
              label={t.emailLabel}
            />
          ),
        },
        {
          id: "phone",
          label: t.contactPhone,
          content: (
            <PhoneField
              name="phone"
              label={t.phoneLabel}
              prefix={t.phonePrefix}
            />
          ),
        },
      ]}
    />
  );
}
