"use client";

import { ConfirmAction } from "@/components/shared/admin/editor/ConfirmAction";
import type { PasswordFormProps } from "@/types/components/pages/admin-account";

const service = () => import("@/services/admin/account");

export function SignOutOthers({ t, ui }: PasswordFormProps) {
  return (
    <ConfirmAction
      {...t.devices.out}
      work={async () => (await service()).signOutOthers()}
      problems={{}}
      ui={ui}
    />
  );
}
