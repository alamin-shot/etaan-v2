"use client";

import { AdminIcon } from "@/components/shared/admin/AdminIcon";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { useDisclosure } from "@/hooks/common/use-disclosure";
import { whatsappTextHref } from "@/lib/phone/phone-links";
import { fill } from "@/lib/text/fill";
import type { SendMessageProps } from "@/types/admin/messages";

// Pick a text; WhatsApp opens with it and staff press send there.
export function SendMessage(props: SendMessageProps) {
  const { name, phone, messages, t, closeLabel } = props;
  const { open, onOpen, onClose } = useDisclosure();
  return (
    <>
      <Button
        variant="outline"
        size="sm"
        iconLeft={<AdminIcon name="chat" size={16} />}
        onClick={onOpen}
      >
        {t.send}
      </Button>
      <Modal
        open={open}
        onClose={onClose}
        title={fill(t.sendTitle, { name })}
        closeLabel={closeLabel}
      >
        <p className="text-sm text-fg-muted">{t.sendHint}</p>
        <ul className="divide-y divide-border">
          {messages.map((one) => (
            <li key={one.id} className="flex flex-col items-start gap-3 py-4">
              <h3 className="text-sm font-semibold">{one.name}</h3>
              <p className="text-sm break-words whitespace-pre-line">
                {one.text}
              </p>
              <Button
                href={whatsappTextHref(phone, one.text)}
                prefetch={false}
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
                aria-label={fill(t.openNamed, { name: one.name })}
                onClick={onClose}
              >
                {t.open}
              </Button>
            </li>
          ))}
        </ul>
      </Modal>
    </>
  );
}
