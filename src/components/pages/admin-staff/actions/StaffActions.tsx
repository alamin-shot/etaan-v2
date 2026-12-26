"use client";

import dynamic from "next/dynamic";

import { ConfirmAction } from "@/components/shared/admin/editor/ConfirmAction";
import { Button } from "@/components/ui/button";
import { useDisclosure } from "@/hooks/common/use-disclosure";
import { fill } from "@/lib/text/fill";
import type { StaffActionsProps } from "@/types/components/pages/admin-staff";

const EditDialog = dynamic(
  () =>
    import("@/components/pages/admin-staff/dialogs/EditDialog").then(
      (m) => m.EditDialog,
    ),
  { ssr: false },
);

const service = () => import("@/services/admin/staff-accounts");

// What the owner can do with one account.
export function StaffActions(props: StaffActionsProps) {
  const { row, t, ui } = props;
  const { open, onOpen, onClose } = useDisclosure();
  const { name } = row;
  const common = { problems: t.problems, ui, variant: "ghost" as const };
  return (
    <div className="flex flex-wrap gap-2 md:justify-end">
      {row.status === "invited" ? (
        <ConfirmAction
          {...common}
          label={t.again.label}
          title={fill(t.again.title, { name })}
          message={t.again.message}
          work={async () => (await service()).sendInviteAgain(row.id)}
        />
      ) : null}
      {row.status === "invited" && props.canRemove ? (
        <ConfirmAction
          {...common}
          label={t.remove.label}
          title={fill(t.remove.title, { name })}
          message={t.remove.message}
          work={async () => (await service()).deleteInvitation(row.id)}
        />
      ) : null}
      {row.twoStep ? (
        <ConfirmAction
          {...common}
          label={t.reset.label}
          title={fill(t.reset.title, { name })}
          message={t.reset.message}
          work={async () => (await service()).resetTwoStep(row.id)}
        />
      ) : null}
      <Button
        size="sm"
        variant="outline"
        onClick={onOpen}
        aria-label={fill(t.editNamed, { name })}
      >
        {t.edit}
      </Button>
      {open ? <EditDialog {...props} open onClose={onClose} /> : null}
    </div>
  );
}
