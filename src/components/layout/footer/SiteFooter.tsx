import { FooterColumn } from "./FooterColumn";
import { FooterLegal } from "./FooterLegal";
import { NewsletterForm } from "./newsletter";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getLocale } from "@/lib/i18n/get-locale";

// Site footer: newsletter (connected, D-213), two link columns, language switch and copyright.
// Links to pages built in later milestones show our 404 until then (D-208).
export async function SiteFooter() {
  const locale = await getLocale();
  const [t, common] = await Promise.all([
    getDictionary(locale, "footer"),
    getDictionary(locale, "common"),
  ]);
  const p = `/${locale}` as const;
  const help = [
    { href: `${p}/faq`, label: t.faq },
    { href: `${p}/shipping`, label: t.shipping },
    { href: `${p}/returns-policy`, label: t.returns },
    { href: `${p}/size-guide`, label: t.sizeGuide },
    { href: `${p}/contact`, label: t.contact },
  ] as const;
  const company = [
    { href: `${p}/about`, label: t.about },
    { href: `${p}/privacy`, label: t.privacy },
    { href: `${p}/terms`, label: t.terms },
    { href: `${p}/login`, label: t.login },
  ] as const;

  return (
    <footer className="mt-auto border-t border-border bg-bg-subtle defer-render">
      <div className="mx-auto grid max-w-page gap-10 px-gutter py-section md:grid-cols-[2fr_1fr_1fr]">
        <NewsletterForm
          title={t.newsletterTitle}
          text={t.newsletterText}
          emailLabel={t.emailLabel}
          submitLabel={t.subscribe}
          locale={locale}
          messages={{
            invalidEmail: t.invalidEmail,
            success: t.newsletterSuccess,
            rateLimited: t.newsletterRateLimited,
            failed: t.newsletterFailed,
            loading: common.loading,
          }}
        />
        <FooterColumn title={t.help} links={help} />
        <FooterColumn title={t.company} links={company} />
      </div>
      <FooterLegal />
    </footer>
  );
}
