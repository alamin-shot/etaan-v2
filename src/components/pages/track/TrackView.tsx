import { TrackOrder } from "./sections/TrackOrder";
import { SimplePage } from "@/components/shared/simple-page";
import { customerSignInOpen } from "@/lib/auth/customer-sign-in-open";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getStoreDetails } from "@/services/content/get-store-details";

// /track (L9): a static page; the form and its answer are the client part.
export async function TrackView() {
  const [t, tAuth, { phone }] = await Promise.all([
    getDictionary("orders"),
    getDictionary("auth"),
    getStoreDetails(),
  ]);
  return (
    <SimplePage title={t.trackTitle}>
      <div className="flex w-full max-w-lg flex-col gap-6">
        <TrackOrder
          t={t}
          tAuth={tAuth}
          phone={phone}
          signInOpen={customerSignInOpen()}
        />
      </div>
    </SimplePage>
  );
}
