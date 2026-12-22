import { FooterColumn } from "./FooterColumn";
import { FooterLegal } from "./FooterLegal";
import { NewsletterForm } from "./newsletter";
import { features } from "@/config/features";
import { cn } from "@/lib/cn";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// Site footer: newsletter (when switched on, features.ts), two link columns and copyright.
export async function SiteFooter() {
  const [t, common] = await Promise.all([
    getDictionary("footer"),
    getDictionary("common"),
  ]);
  const help = [
    { href: "/track", label: t.track },
    { href: "/faq", label: t.faq },
    { href: "/shipping", label: t.shipping },
    { href: "/returns-policy", label: t.returns },
    { href: "/size-guide", label: t.sizeGuide },
    { href: "/contact", label: t.contact },
  ] as const;
  const company = [
    { href: "/about", label: t.about },
    { href: "/privacy", label: t.privacy },
    { href: "/terms", label: t.terms },
    { href: "/login", label: t.login },
  ] as const;

  return (
    <footer className="mt-auto border-t border-border bg-bg-subtle defer-render">
      <div
        className={cn(
          "mx-auto grid max-w-page gap-10 px-gutter py-section",
          features.newsletter ? "md:grid-cols-[2fr_1fr_1fr]" : "sm:grid-cols-2",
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
        <FooterColumn title={t.help} links={help} />
        <FooterColumn title={t.company} links={company} />
      </div>
      <FooterLegal />
    </footer>
  );
}
