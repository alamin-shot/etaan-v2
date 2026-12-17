import { buttonClasses } from "@/components/ui/button";
import { oauthStartHref } from "@/lib/auth/oauth-start-href";
import type { OauthButtonListProps } from "@/types/components/pages/login";

const CLASSES = buttonClasses({
  variant: "outline",
  size: "md",
  fullWidth: true,
});

// "Continue with Google / Facebook": plain links to our start route (a full page load, no client
// JS). Only switched-on providers are listed (D-227 Q6, D-243).
export function OauthButtonList({
  t,
  providers,
  returnTo,
}: OauthButtonListProps) {
  const labels = { google: t.continueGoogle, facebook: t.continueFacebook };
  return (
    <div className="flex flex-col gap-3 pt-2">
      {providers.map((provider) => (
        <a
          key={provider}
          href={oauthStartHref(provider, returnTo)}
          className={CLASSES}
        >
          {labels[provider]}
        </a>
      ))}
    </div>
  );
}
