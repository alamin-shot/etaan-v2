import { Button } from "@/components/ui/button";
import { QrCode } from "@/components/ui/qr-code";
import type { EnrollStepProps } from "@/types/components/pages/admin-login";

// First sign-in (D-329): add the account to an authenticator app, then on to the code page.
export function EnrollStep({ enroll, onNext, t }: EnrollStepProps) {
  return (
    <section
      aria-labelledby="enroll-title"
      className="flex flex-col items-center gap-4"
    >
      <div className="flex flex-col gap-1 self-stretch">
        <h2 id="enroll-title" className="font-semibold">
          {t.title}
        </h2>
        <p className="text-sm text-fg-muted">{t.intro}</p>
      </div>
      <QrCode text={enroll.uri} label={t.alt} />
      <p className="self-stretch text-sm text-fg-muted">
        {t.manual}
        <code className="mt-1 block break-all text-fg select-all">
          {enroll.key}
        </code>
      </p>
      <p className="self-stretch text-sm text-fg-muted">{t.keep}</p>
      <Button type="button" fullWidth onClick={onNext}>
        {t.next}
      </Button>
    </section>
  );
}
