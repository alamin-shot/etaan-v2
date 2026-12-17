"use client";

import { Icon } from "@/components/ui/icon";
import { IconButton } from "@/components/ui/icon-button";
import { useAccountLink } from "@/hooks/auth/use-account-link";
import type { AccountLinkProps } from "@/types/components/layout/header";

// Client leaf of the header account icon: same size as the server fallback, so nothing moves.
export function AccountLink({ label }: AccountLinkProps) {
  const href = useAccountLink();
  return (
    <IconButton
      href={href}
      prefetch={false}
      label={label}
      icon={<Icon name="user" />}
    />
  );
}
