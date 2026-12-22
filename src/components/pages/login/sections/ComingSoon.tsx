import { Button } from "@/components/ui/button";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// /login while customer sign-in is closed (D-293): what still works without an account.
export async function ComingSoon() {
  const [t, tFooter, tCart] = await Promise.all([
    getDictionary("auth"),
    getDictionary("footer"),
    getDictionary("cart"),
  ]);
  return (
    <>
      <p className="text-fg-muted">{t.comingSoonText}</p>
      <div className="flex flex-col gap-3">
        <Button href="/" fullWidth>
          {tCart.continueShopping}
        </Button>
        <Button href="/track" variant="outline" fullWidth>
          {tFooter.track}
        </Button>
      </div>
    </>
  );
}
