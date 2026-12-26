import { FooterColumn } from "./FooterColumn";
import { FooterContact } from "./FooterContact";
import { FooterLegal } from "./FooterLegal";
import { NewsletterForm } from "./newsletter";
import { features } from "@/config/features";
import { cn } from "@/lib/cn";
import { footerColumns } from "@/lib/content/footer-columns";
import { storeContact } from "@/lib/content/store-contact";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getStoreDetails } from "@/services/content/get-store-details";

// Site footer: newsletter (when switched on, features.ts), two link columns, the shop's contact
// details (when staff saved any) and copyright.
export async function SiteFooter() {
  const [t, common, store, columns] = await Promise.all([
    getDictionary("footer"),
    getDictionary("common"),
    getStoreDetails(),
    footerColumns(),
  ]);
  const contact = storeContact(store);

  return (
    <footer className="mt-auto border-t border-border bg-bg-subtle defer-render">
      <div
        className={cn(
          "mx-auto grid max-w-page gap-10 px-gutter py-section",
          features.newsletter ? "md:grid-cols-[2fr_1fr_1fr]" : "sm:grid-cols-2",
          !contact.empty && !features.newsletter && "md:grid-cols-3",
        )}
      >
        {features.newsletter ? (
          <NewsletterForm
            title={t.newsletterTitle}
            text={t.newsletterText}
            emailLabel={t.emailLabel}
            submitLabel={t.subscribe}
            messages={{
              invalidEmail: t.invalidEmail,
              success: t.newsletterSuccess,
              rateLimited: t.newsletterRateLimited,
              failed: t.newsletterFailed,
              loading: common.loading,
            }}
          />
        ) : null}
        {columns.map((column) => (
          <FooterColumn key={column.title} {...column} />
        ))}
        <FooterContact
          contact={contact}
          title={t.getInTouch}
          names={t.social}
        />
      </div>
      <FooterLegal />
    </footer>
  );
}
