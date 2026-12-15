import { AuthSync } from "./AuthSync";
import { RefreshOverlay } from "./RefreshOverlay";
import { SessionWatcher } from "./SessionWatcher";
import { Toaster } from "@/components/shared/toast";
import { getDictionary } from "@/lib/i18n/get-dictionary";

// Session pieces for every page (server part: only the text). The client leaves render nothing
// on the server except the empty toast live region.
export async function SessionLayer() {
  const [t, tCommon] = await Promise.all([
    getDictionary("auth"),
    getDictionary("common"),
  ]);
  return (
    <>
      <AuthSync />
      <SessionWatcher />
      <RefreshOverlay label={tCommon.loading} />
      <Toaster closeLabel={t.close} />
    </>
  );
}
