import { CART_SESSION_HEADER } from "@/constants/cart/cart";
import { bearerUser } from "@/mocks/helpers/bearer-user";
import { fail } from "@/mocks/helpers/respond";
import type { DataSourceRequest } from "@/types/data-source/request";
import type { MockCartOwnerResult } from "@/types/mocks/cart";
import type { MockStore } from "@/types/mocks/store";

// A signed-in customer has one bag on every device; a guest's bag belongs to the cart cookie (L6).
export async function cartOwner(
  store: MockStore,
  request: DataSourceRequest,
): Promise<MockCartOwnerResult> {
  const session = request.headers?.[CART_SESSION_HEADER] ?? "";
  if (request.headers?.authorization) {
    const auth = await bearerUser(store, request);
    if (!auth.ok) return auth;
    return { ok: true, key: `user-${auth.user.id}`, session, user: auth.user };
  }
  if (!session) {
    return {
      ok: false,
      response: fail(422, "VALIDATION_FAILED", "Invalid request."),
    };
  }
  return { ok: true, key: session, session, user: null };
}
