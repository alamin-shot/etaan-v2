import { StoreContact } from "@/components/features/store-contact";
import { storeContact } from "@/lib/content/store-contact";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getStoreDetails } from "@/services/content/get-store-details";

// The shop's saved contact details, above the text of the contact page.
export async function ContactDetails() {
  const [t, store] = await Promise.all([
    getDictionary("footer"),
    getStoreDetails(),
  ]);
  const contact = storeContact(store);
  if (contact.empty) return null;
  return <StoreContact contact={contact} names={t.social} />;
}
