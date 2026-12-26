import { StoreContact } from "@/components/features/store-contact";
import type { FooterContactProps } from "@/types/components/layout/footer";

// "Get in touch" column; hidden while the shop has no saved contact details.
export function FooterContact({ title, contact, names }: FooterContactProps) {
  if (contact.empty) return null;
  return (
    <section aria-label={title}>
      <h2 className="mb-4 text-xs font-bold caps">{title}</h2>
      <StoreContact contact={contact} names={names} />
    </section>
  );
}
