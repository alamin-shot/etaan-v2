"use client";

import dynamic from "next/dynamic";

import { Button } from "@/components/ui/button";
import { useDisclosure } from "@/hooks/common/use-disclosure";
import type { StaffDialogText } from "@/types/components/pages/admin-staff";

const InviteDialog = dynamic(
  () =>
    import("@/components/pages/admin-staff/dialogs/InviteDialog").then(
      (m) => m.InviteDialog,
    ),
  { ssr: false },
);

// "Invite someone"; the form loads when it opens.
export function InviteButton(props: StaffDialogText) {
  const { open, onOpen, onClose } = useDisclosure();
  return (
    <>
      <Button size="sm" onClick={onOpen}>
        {props.t.invite}
      </Button>
      {open ? <InviteDialog {...props} open onClose={onClose} /> : null}
    </>
  );
}
