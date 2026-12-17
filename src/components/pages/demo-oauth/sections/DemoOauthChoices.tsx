import { FormAlert } from "@/components/shared/form";
import { buttonClasses } from "@/components/ui/button";
import { getDemoOauthChoices } from "@/services/demo/get-demo-oauth-choices";
import type { DemoOauthChoicesProps } from "@/types/components/pages/demo-oauth";

const MAIN = buttonClasses({ variant: "primary", size: "md", fullWidth: true });
const OTHER = buttonClasses({
  variant: "outline",
  size: "md",
  fullWidth: true,
});

// The fake provider's answers: plain links back to our callback (a full load, like a real
// provider redirect). Per request: every visit gets fresh one-time codes.
export async function DemoOauthChoices({
  t,
  provider,
  searchParams,
}: DemoOauthChoicesProps) {
  const result = await getDemoOauthChoices(provider, await searchParams);
  if (!result.ok) return <FormAlert tone="error">{t.failed}</FormAlert>;
  const labels = {
    verified: t.demoOauthVerified,
    unverified: t.demoOauthUnverified,
    "no-email": t.demoOauthNoEmail,
  };
  return (
    <div className="flex flex-col gap-3">
      {result.data.choices.map(({ choice, href }) => (
        <a
          key={choice}
          href={href}
          className={choice === "verified" ? MAIN : OTHER}
        >
          {labels[choice]}
        </a>
      ))}
      <a href={result.data.cancelHref} className={OTHER}>
        {t.demoOauthCancel}
      </a>
    </div>
  );
}
