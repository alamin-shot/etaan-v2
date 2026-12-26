"use client";

import { AdminIcon } from "@/components/shared/admin/AdminIcon";
import { Button } from "@/components/ui/button";
import { useCopyText } from "@/hooks/common/use-copy-text";
import { toLocalPhone } from "@/lib/auth/to-bd-phone";
import { telHref, whatsappHref } from "@/lib/phone/phone-links";
import { fill } from "@/lib/text/fill";
import type { ContactButtonsProps } from "@/types/components/shared/admin-contact";

// Reach a customer: call, WhatsApp, or copy the number (D-310).
export function ContactButtons({ name, phone, t }: ContactButtonsProps) {
  const { result, copy } = useCopyText();
  const text = { idle: t.copy, copied: t.copied, failed: t.failed }[result];
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        href={telHref(phone)}
        prefetch={false}
        variant="outline"
        size="sm"
        iconLeft={<AdminIcon name="phone" size={16} />}
        aria-label={fill(t.callNamed, { name })}
      >
        {t.call}
      </Button>
      <Button
        href={whatsappHref(phone)}
        prefetch={false}
        target="_blank"
        rel="noopener noreferrer"
        variant="outline"
        size="sm"
        iconLeft={<AdminIcon name="chat" size={16} />}
        aria-label={fill(t.whatsappNamed, { name })}
      >
        {t.whatsapp}
      </Button>
      <Button
        variant="outline"
        size="sm"
        iconLeft={<AdminIcon name="copy" size={16} />}
        onClick={() => copy(toLocalPhone(phone))}
      >
        <span aria-live="polite">{text}</span>
      </Button>
    </div>
  );
}
