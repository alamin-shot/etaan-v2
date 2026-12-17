"use client";

import { PhoneField, TextField } from "@/components/shared/form";
import { Tabs } from "@/components/ui/tabs";
import type { ChannelTabsProps } from "@/types/components/pages/login";

// Where the code goes (D-240): Phone (SMS) first and chosen by default, or Email.
export function ChannelTabs({ t, value, onChange }: ChannelTabsProps) {
  return (
    <Tabs
      label={t.channelLabel}
      value={value}
      onChange={(id) => onChange(id === "email" ? "email" : "sms")}
      items={[
        {
          id: "sms",
          label: t.channelSms,
          content: (
            <PhoneField
              name="phone"
              label={t.phoneLabel}
              prefix={t.phonePrefix}
              enterKeyHint="send"
            />
          ),
        },
        {
          id: "email",
          label: t.channelEmail,
          content: (
            <TextField
              name="email"
              type="email"
              autoComplete="email"
              label={t.emailLabel}
              enterKeyHint="send"
            />
          ),
        },
      ]}
    />
  );
}
