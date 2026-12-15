import { AuthSync } from "./AuthSync";
import { RefreshOverlay } from "./RefreshOverlay";
import { SessionWatcher } from "./SessionWatcher";
import { Toaster } from "@/components/shared/toast";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getLocale } from "@/lib/i18n/get-locale";

// Session pieces for every page (server part: only the text). The client leaves render nothing
// on the server except the empty toast live region.
export async function SessionLayer() {
  const locale = await getLocale();
  const [t, tCommon] = await Promise.all([
    getDictionary(locale, "auth"),
    getDictionary(locale, "common"),
  ]);
  return (
    <>
      <AuthSync />
      <SessionWatcher expiredMessage={t.expiredToast} />
      <RefreshOverlay label={tCommon.loading} />
      <Toaster closeLabel={t.close} />
    </>
  );
}
