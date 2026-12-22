import { loadCatalog } from "@/mocks/catalog/load-catalog";
import { cartOwner } from "@/mocks/handlers/cart/cart-owner";
import { readCheckout } from "@/mocks/handlers/checkout/checkout-store";
import { fail } from "@/mocks/helpers/respond";
import type { DataSourceRequest } from "@/types/data-source/request";
import type { MockCheckoutAccess } from "@/types/mocks/checkout";
import type { MockContext } from "@/types/mocks/handler";

// Every /checkout/{id} call: the checkout must belong to this device's bag or this customer, and
// never to another customer who used the same device.
// Someone else's looks exactly like one that does not exist.
export async function checkoutAccess(
  request: DataSourceRequest,
  context: MockContext,
): Promise<MockCheckoutAccess> {
  const { store, params } = context;
  const owner = await cartOwner(store, request);
  if (!owner.ok) return owner;
  const record = await readCheckout(store, params.id ?? "");
  const othersCustomer =
    owner.user !== null &&
    Boolean(record?.userId) &&
    record?.userId !== owner.user.id;
  const mine =
    record !== null &&
    !othersCustomer &&
    ((owner.session !== "" && record.session === owner.session) ||
      (owner.user !== null && record.userId === owner.user.id));
  if (!mine) {
    return { ok: false, response: fail(404, "NOT_FOUND", "Not found.") };
  }
  const products = (await loadCatalog(store)).all;
  const userId = owner.user?.id ?? record.userId;
  return {
    ok: true,
    call: { context, owner, products, record: { ...record, userId } },
  };
}
