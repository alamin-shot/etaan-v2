import { AdminIcon } from "@/components/shared/admin/AdminIcon";
import { IconButton } from "@/components/ui/icon-button";
import { telHref } from "@/lib/phone/phone-links";
import { fill } from "@/lib/text/fill";
import type { ContactButtonsProps } from "@/types/components/shared/admin-contact";

// One tap calls the customer: the phone layout of a list.
export function CallButton({ name, phone, t }: ContactButtonsProps) {
  return (
    <IconButton
      href={telHref(phone)}
      prefetch={false}
      variant="outline"
      icon={<AdminIcon name="phone" size={20} />}
      label={fill(t.callNamed, { name })}
    />
  );
}
