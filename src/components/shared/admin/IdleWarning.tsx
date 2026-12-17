"use client";

import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { useIdleLogout } from "@/hooks/admin/session/use-idle-logout";
import { fill } from "@/lib/text/fill";
import type { IdleWarningProps } from "@/types/components/shared/admin";

// "Are you still there?" 2 minutes before the idle logout (D-162). Closing it = staying.
export function IdleWarning({ t, closeLabel }: IdleWarningProps) {
  const { secondsLeft, stay, logOutNow } = useIdleLogout();
  return (
    <Modal
      open={secondsLeft !== null}
      onClose={stay}
      title={t.title}
      closeLabel={closeLabel}
      footer={
        <div className="flex flex-wrap justify-end gap-2">
          <Button variant="outline" onClick={logOutNow}>
            {t.logOut}
          </Button>
          <Button onClick={stay}>{t.stay}</Button>
        </div>
      }
    >
      <p role="timer" aria-live="off">
        {fill(t.text, { seconds: secondsLeft ?? 0 })}
      </p>
    </Modal>
  );
}
